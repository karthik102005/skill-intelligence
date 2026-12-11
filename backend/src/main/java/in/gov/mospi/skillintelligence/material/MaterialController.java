package in.gov.mospi.skillintelligence.material;

import in.gov.mospi.skillintelligence.auth.AuthenticatedUser;
import in.gov.mospi.skillintelligence.common.SecurityConfig;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

@RestController
@RequestMapping("/api/v1/admin/materials")
@PreAuthorize("hasAnyRole('ADMIN', 'TRAINER')")
public class MaterialController {

    private final MaterialService materialService;

    public MaterialController(MaterialService materialService) {
        this.materialService = materialService;
    }

    @GetMapping
    public ResponseEntity<List<MaterialService.MaterialDto>> listMaterials() {
        return ResponseEntity.ok(materialService.listMaterials());
    }

    @GetMapping("/{id}")
    public ResponseEntity<MaterialService.MaterialDetailDto> getMaterial(@PathVariable Long id) {
        return ResponseEntity.ok(materialService.getMaterialDetail(id));
    }

    @PostMapping(consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    @io.swagger.v3.oas.annotations.Operation(summary = "Upload PDF, DOCX, PPTX, TXT, or subtitle transcript material")
    public ResponseEntity<MaterialService.MaterialDto> uploadMaterial(
            @RequestPart("file") MultipartFile file,
            @RequestParam(value = "title", required = false) String title
    ) {
        AuthenticatedUser actor = SecurityConfig.requireCurrentUser();
        return ResponseEntity.status(HttpStatus.CREATED).body(materialService.uploadAndExtract(file, title, actor));
    }
}
