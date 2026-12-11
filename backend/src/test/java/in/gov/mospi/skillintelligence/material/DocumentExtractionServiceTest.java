package in.gov.mospi.skillintelligence.material;

import in.gov.mospi.skillintelligence.common.ApiException;
import in.gov.mospi.skillintelligence.common.AppProperties;
import org.apache.pdfbox.pdmodel.PDDocument;
import org.apache.pdfbox.pdmodel.PDPage;
import org.apache.poi.xwpf.usermodel.XWPFDocument;
import org.apache.poi.xslf.usermodel.XMLSlideShow;
import org.junit.jupiter.api.Test;

import java.io.ByteArrayOutputStream;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

class DocumentExtractionServiceTest {

    private final DocumentExtractionService service = new DocumentExtractionService(new AppProperties());

    @Test
    void extractsTextFromDocxContent() throws Exception {
        byte[] bytes;
        try (XWPFDocument document = new XWPFDocument(); ByteArrayOutputStream output = new ByteArrayOutputStream()) {
            document.createParagraph().createRun().setText("Sampling frame quality matters.");
            document.write(output);
            bytes = output.toByteArray();
        }

        DocumentExtractionService.ExtractionResult result = service.extract(bytes, "training.docx");

        assertEquals("EXTRACTED", result.processingStatus());
        assertTrue(result.extractedText().contains("Sampling frame quality matters."));
        assertEquals(".docx", result.extension());
    }

    @Test
    void extractsTextFromPowerPointSlides() throws Exception {
        byte[] bytes;
        try (XMLSlideShow presentation = new XMLSlideShow(); ByteArrayOutputStream output = new ByteArrayOutputStream()) {
            presentation.createSlide().createTextBox().setText("Official statistics quality checks.");
            presentation.write(output);
            bytes = output.toByteArray();
        }

        DocumentExtractionService.ExtractionResult result = service.extract(bytes, "training.pptx");

        assertEquals("EXTRACTED", result.processingStatus());
        assertTrue(result.extractedText().contains("Official statistics quality checks."));
        assertEquals(".pptx", result.extension());
        assertEquals(1, result.pageCount());
    }

    @Test
    void acceptsPlainTextAndSubtitleTranscriptSources() {
        DocumentExtractionService.ExtractionResult text = service.extract(
                "Sampling supports reliable estimates.".getBytes(java.nio.charset.StandardCharsets.UTF_8), "notes.txt");
        DocumentExtractionService.ExtractionResult captions = service.extract(
                "1\\n00:00:01.000 --> 00:00:03.000\\nData quality is essential.".getBytes(java.nio.charset.StandardCharsets.UTF_8),
                "lesson.vtt");

        assertEquals(".txt", text.extension());
        assertTrue(text.extractedText().contains("Sampling supports reliable estimates."));
        assertEquals(".vtt", captions.extension());
        assertTrue(captions.extractedText().contains("Data quality is essential."));
    }

    @Test
    void marksTextlessPdfAsScannedOrEmpty() throws Exception {
        byte[] bytes;
        try (PDDocument document = new PDDocument(); ByteArrayOutputStream output = new ByteArrayOutputStream()) {
            document.addPage(new PDPage());
            document.save(output);
            bytes = output.toByteArray();
        }

        DocumentExtractionService.ExtractionResult result = service.extract(bytes, "empty.pdf");

        assertEquals("SCANNED_OR_EMPTY", result.processingStatus());
        assertEquals(1, result.pageCount());
        assertEquals("", result.extractedText());
    }

    @Test
    void rejectsFileNameSpoofingAndEnforcesConfiguredSizeLimit() {
        assertThrows(ApiException.class, () -> service.extract("not a pdf".getBytes(), "spoofed.pdf"));

        AppProperties properties = new AppProperties();
        properties.getStorage().setMaxFileBytes(4);
        DocumentExtractionService limited = new DocumentExtractionService(properties);
        assertThrows(ApiException.class, () -> limited.extract(new byte[5], "too-large.pdf"));
    }
}
