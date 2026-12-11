package in.gov.mospi.skillintelligence.material;

import in.gov.mospi.skillintelligence.auth.AuthenticatedUser;
import in.gov.mospi.skillintelligence.common.ApiException;
import in.gov.mospi.skillintelligence.common.AppProperties;
import in.gov.mospi.skillintelligence.common.AuditService;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.time.Instant;
import java.util.List;
import java.util.UUID;

@Service
public class MaterialService {

    private final LearningMaterialRepository materialRepository;
    private final DocumentExtractionService extractionService;
    private final AppProperties appProperties;
    private final AuditService auditService;

    public MaterialService(
            LearningMaterialRepository materialRepository,
            DocumentExtractionService extractionService,
            AppProperties appProperties,
            AuditService auditService
    ) {
        this.materialRepository = materialRepository;
        this.extractionService = extractionService;
        this.appProperties = appProperties;
        this.auditService = auditService;
    }

    @Transactional
    public MaterialDto uploadAndExtract(MultipartFile file, String title, AuthenticatedUser actor) {
        if (file == null || file.isEmpty()) {
            throw new ApiException(HttpStatus.BAD_REQUEST, "EMPTY_FILE", "Please select a supported document, presentation, text, or transcript file.");
        }
        String sanitizedOriginal = sanitizeFilename(file.getOriginalFilename());
        byte[] bytes;
        try {
            bytes = file.getBytes();
        } catch (IOException ex) {
            throw new ApiException(HttpStatus.BAD_REQUEST, "READ_FAILED", "Could not read uploaded file.");
        }

        DocumentExtractionService.ExtractionResult extracted = extractionService.extract(bytes, sanitizedOriginal);
        String storageName = UUID.randomUUID() + extracted.extension();
        storeSafely(bytes, storageName);

        LearningMaterialEntity entity = new LearningMaterialEntity();
        entity.setTitle(title != null && !title.isBlank() ? title.trim() : sanitizedOriginal);
        entity.setOriginalFilename(sanitizedOriginal);
        entity.setStorageName(storageName);
        entity.setContentType(extracted.contentType());
        entity.setFileSizeBytes(bytes.length);
        entity.setPageCount(extracted.pageCount());
        entity.setExtractedCharCount(extracted.extractedText().length());
        entity.setExtractedText(extracted.extractedText());
        entity.setProcessingStatus(extracted.processingStatus());
        entity.setAccessPolicy("TRAINER_ONLY");
        entity.setUploadedBy(actor.userId());
        entity = materialRepository.save(entity);

        auditService.record(actor.userId(), "MATERIAL_UPLOADED", "MATERIAL", String.valueOf(entity.getId()),
                "Uploaded " + sanitizedOriginal + " (" + extracted.processingStatus() + ")");
        return toDto(entity);
    }

    @Transactional(readOnly = true)
    public List<MaterialDto> listMaterials() {
        return materialRepository.findAllByOrderByCreatedAtDesc().stream()
                .map(this::toDto)
                .toList();
    }

    @Transactional(readOnly = true)
    public MaterialDetailDto getMaterialDetail(Long id) {
        LearningMaterialEntity entity = materialRepository.findById(id)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "MATERIAL_NOT_FOUND", "Material not found."));
        return new MaterialDetailDto(
                entity.getId(),
                entity.getTitle(),
                entity.getOriginalFilename(),
                entity.getContentType(),
                entity.getFileSizeBytes(),
                entity.getPageCount(),
                entity.getExtractedCharCount(),
                entity.getExtractedText() != null ? entity.getExtractedText() : "",
                entity.getProcessingStatus(),
                entity.getAccessPolicy(),
                entity.getCreatedAt()
        );
    }

    private void storeSafely(byte[] bytes, String storageName) {
        try {
            Path rootDir = Paths.get(appProperties.getStorage().getUploadDir()).toAbsolutePath().normalize();
            Files.createDirectories(rootDir);
            Path target = rootDir.resolve(storageName).normalize();
            if (!target.startsWith(rootDir)) {
                throw new ApiException(HttpStatus.BAD_REQUEST, "INVALID_PATH", "Invalid storage path.");
            }
            Files.write(target, bytes);
        } catch (ApiException ex) {
            throw ex;
        } catch (IOException ex) {
            throw new ApiException(HttpStatus.INTERNAL_SERVER_ERROR, "STORAGE_ERROR", "Unable to store uploaded file.");
        }
    }

    private static String sanitizeFilename(String name) {
        if (name == null || name.isBlank()) return "document";
        return Paths.get(name).getFileName().toString().replaceAll("[^a-zA-Z0-9._-]", "_");
    }

    private MaterialDto toDto(LearningMaterialEntity e) {
        String text = e.getExtractedText() != null ? e.getExtractedText() : "";
        String preview = text.length() <= 400 ? text : text.substring(0, 400) + "...";
        return new MaterialDto(
                e.getId(),
                e.getTitle(),
                e.getOriginalFilename(),
                e.getContentType(),
                e.getFileSizeBytes(),
                e.getPageCount(),
                e.getExtractedCharCount(),
                preview,
                e.getProcessingStatus(),
                e.getAccessPolicy(),
                e.getCreatedAt()
        );
    }

    public record MaterialDto(
            Long id, String title, String originalFilename, String contentType, long fileSizeBytes,
            int pageCount, int extractedCharCount, String extractedPreview, String processingStatus,
            String accessPolicy, Instant createdAt
    ) {}

    public record MaterialDetailDto(
            Long id, String title, String originalFilename, String contentType, long fileSizeBytes,
            int pageCount, int extractedCharCount, String extractedText, String processingStatus,
            String accessPolicy, Instant createdAt
    ) {}
}
