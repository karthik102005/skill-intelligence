package in.gov.mospi.skillintelligence.material;

import in.gov.mospi.skillintelligence.common.ApiException;
import in.gov.mospi.skillintelligence.common.AppProperties;
import org.apache.pdfbox.Loader;
import org.apache.pdfbox.pdmodel.PDDocument;
import org.apache.pdfbox.text.PDFTextStripper;
import org.apache.poi.xwpf.extractor.XWPFWordExtractor;
import org.apache.poi.xwpf.usermodel.XWPFDocument;
import org.apache.poi.xslf.extractor.XSLFExtractor;
import org.apache.poi.xslf.usermodel.XMLSlideShow;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;

import java.io.ByteArrayInputStream;
import java.io.IOException;
import java.nio.charset.StandardCharsets;

@Service
public class DocumentExtractionService {

    private final AppProperties appProperties;

    public DocumentExtractionService(AppProperties appProperties) {
        this.appProperties = appProperties;
    }

    public ExtractionResult extract(byte[] bytes, String originalFilename) {
        if (bytes == null || bytes.length == 0) {
            throw new ApiException(HttpStatus.BAD_REQUEST, "EMPTY_FILE", "Uploaded file is empty.");
        }
        if (bytes.length > appProperties.getStorage().getMaxFileBytes()) {
            throw new ApiException(HttpStatus.PAYLOAD_TOO_LARGE, "FILE_TOO_LARGE", "Uploaded file exceeds maximum allowed size.");
        }

        if (isPdfMagic(bytes)) {
            return extractPdf(bytes);
        }
        if (isZipMagic(bytes)) {
            String filename = originalFilename == null ? "" : originalFilename.toLowerCase();
            if (filename.endsWith(".docx")) return extractDocx(bytes);
            if (filename.endsWith(".pptx")) return extractPptx(bytes);
        }
        String filename = originalFilename == null ? "" : originalFilename.toLowerCase();
        if (filename.endsWith(".txt") || filename.endsWith(".srt") || filename.endsWith(".vtt")) {
            return extractPlainText(bytes, filename.substring(filename.lastIndexOf('.')));
        }
        throw new ApiException(HttpStatus.BAD_REQUEST, "UNSUPPORTED_FILE_TYPE",
                "Supported materials are PDF, DOCX, PPTX, TXT, SRT, and VTT files.");
    }

    private ExtractionResult extractPdf(byte[] bytes) {
        try (PDDocument doc = Loader.loadPDF(bytes)) {
            int pages = doc.getNumberOfPages();
            if (pages > appProperties.getStorage().getMaxPdfPages()) {
                throw new ApiException(HttpStatus.BAD_REQUEST, "TOO_MANY_PAGES",
                        "PDF exceeds maximum allowed page limit (" + appProperties.getStorage().getMaxPdfPages() + ").");
            }
            PDFTextStripper stripper = new PDFTextStripper();
            String raw = stripper.getText(doc);
            String cleaned = normalizeText(raw);
            if (cleaned.isBlank()) {
                return new ExtractionResult("application/pdf", ".pdf", pages, "", "SCANNED_OR_EMPTY");
            }
            return new ExtractionResult("application/pdf", ".pdf", pages, truncate(cleaned), "EXTRACTED");
        } catch (ApiException ex) {
            throw ex;
        } catch (IOException ex) {
            throw new ApiException(HttpStatus.BAD_REQUEST, "INVALID_PDF", "Unable to parse PDF document.");
        }
    }

    private ExtractionResult extractDocx(byte[] bytes) {
        try (XWPFDocument doc = new XWPFDocument(new ByteArrayInputStream(bytes));
             XWPFWordExtractor extractor = new XWPFWordExtractor(doc)) {
            String raw = extractor.getText();
            String cleaned = normalizeText(raw);
            if (cleaned.isBlank()) {
                return new ExtractionResult(
                        "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
                        ".docx",
                        1,
                        "",
                        "SCANNED_OR_EMPTY"
                );
            }
            return new ExtractionResult(
                    "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
                    ".docx",
                    Math.max(1, doc.getParagraphs().size() / 20 + 1),
                    truncate(cleaned),
                    "EXTRACTED"
            );
        } catch (Exception ex) {
            throw new ApiException(HttpStatus.BAD_REQUEST, "INVALID_DOCX", "Unable to parse DOCX document.");
        }
    }

    private ExtractionResult extractPptx(byte[] bytes) {
        try (XMLSlideShow slides = new XMLSlideShow(new ByteArrayInputStream(bytes));
             XSLFExtractor extractor = new XSLFExtractor(slides)) {
            String cleaned = normalizeText(extractor.getText());
            int slideCount = slides.getSlides().size();
            return new ExtractionResult(
                    "application/vnd.openxmlformats-officedocument.presentationml.presentation",
                    ".pptx",
                    slideCount,
                    truncate(cleaned),
                    cleaned.isBlank() ? "SCANNED_OR_EMPTY" : "EXTRACTED"
            );
        } catch (Exception ex) {
            throw new ApiException(HttpStatus.BAD_REQUEST, "INVALID_PPTX", "Unable to parse PowerPoint presentation.");
        }
    }

    private ExtractionResult extractPlainText(byte[] bytes, String extension) {
        String raw = new String(bytes, StandardCharsets.UTF_8);
        if (raw.indexOf('\u0000') >= 0) {
            throw new ApiException(HttpStatus.BAD_REQUEST, "INVALID_TEXT", "Text material must be UTF-8 text.");
        }
        String cleaned = normalizeText(raw);
        return new ExtractionResult("text/plain", extension, 1, truncate(cleaned),
                cleaned.isBlank() ? "SCANNED_OR_EMPTY" : "EXTRACTED");
    }

    private String truncate(String text) {
        int maxChars = appProperties.getStorage().getMaxExtractedChars();
        return text.length() <= maxChars ? text : text.substring(0, maxChars);
    }

    private static String normalizeText(String raw) {
        if (raw == null) return "";
        return raw.replace("\r\n", "\n").replaceAll("[ \\t]+", " ").trim();
    }

    private static boolean isPdfMagic(byte[] bytes) {
        if (bytes.length < 5) return false;
        String header = new String(bytes, 0, 5, StandardCharsets.US_ASCII);
        return "%PDF-".equals(header);
    }

    private static boolean isZipMagic(byte[] bytes) {
        return bytes.length >= 4 && bytes[0] == 0x50 && bytes[1] == 0x4B;
    }

    public record ExtractionResult(
            String contentType,
            String extension,
            int pageCount,
            String extractedText,
            String processingStatus
    ) {}
}
