package com.researchgap.finder.service;

import com.researchgap.finder.config.PdfConfig;
import com.researchgap.finder.domain.model.PdfMetadata;
import org.apache.pdfbox.Loader;
import org.apache.pdfbox.pdmodel.PDDocument;
import org.apache.pdfbox.text.PDFTextStripper;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.text.Normalizer;

@Service
public class PdfExtractionService {

    private static final Logger log = LoggerFactory.getLogger(PdfExtractionService.class);

    public record ExtractionResult(PdfMetadata metadata, String text) {}

    public ExtractionResult extractText(MultipartFile file) throws IOException {
        String filename = file.getOriginalFilename();
        long fileSize = file.getSize();
        log.info("Upload Started: {}", filename);
        
        long startTime = System.currentTimeMillis();
        log.info("Extraction Started: {}", filename);

        byte[] fileBytes = file.getBytes();
        
        try (PDDocument document = Loader.loadPDF(fileBytes)) {
            if (document.isEncrypted()) {
                log.error("Failed to extract: Document is encrypted/password protected");
                throw new IOException("Password protected or encrypted PDFs are not supported");
            }

            int pages = document.getNumberOfPages();
            if (pages == 0) {
                log.error("Failed to extract: Document is empty");
                throw new IOException("The uploaded PDF has no pages");
            }

            PDFTextStripper stripper = new PDFTextStripper();
            stripper.setSortByPosition(true);
            String rawText = stripper.getText(document);

            if (rawText == null || rawText.trim().isEmpty()) {
                log.error("Failed to extract: No extractable text found");
                throw new IOException("No extractable text found in this PDF");
            }

            // Clean and Preprocess text
            String cleanedText = preprocessText(rawText);

            // Calculate metadata parameters
            int characterCount = cleanedText.length();
            int wordCount = countWords(cleanedText);
            
            // Estimated Reading Time: wordCount / WPM
            int minutes = Math.max(1, wordCount / PdfConfig.ESTIMATED_WPM);
            String readingTime = minutes + " min";

            long durationMs = System.currentTimeMillis() - startTime;
            String extractionTime = durationMs + " ms";

            log.info("Extraction Completed: {} (pages: {}, words: {}, time: {})", 
                    filename, pages, wordCount, extractionTime);

            PdfMetadata metadata = new PdfMetadata(
                filename,
                fileSize,
                pages,
                wordCount,
                characterCount,
                readingTime,
                extractionTime
            );

            return new ExtractionResult(metadata, cleanedText);
        }
    }

    private String preprocessText(String text) {
        if (text == null) return "";

        // Normalize Unicode characters
        String normalized = Normalizer.normalize(text, Normalizer.Form.NFC);

        // Replace duplicate line breaks with a single clean break
        String cleanLineBreaks = normalized.replaceAll("(?m)^[ \t]*\r?\n", "\n");

        // Combine hyphenated words split across line breaks (e.g. self-\nlearning -> self-learning)
        String combinedHyphens = cleanLineBreaks.replaceAll("(\\w+)-\\s*\\r?\\n\\s*(\\w+)", "$1$2");

        // Combine broken sentences on different lines where appropriate (lines not ending in punctuation)
        String combinedSentences = combinedHyphens.replaceAll("([^.\\n!\\?\\:\\;])\\r?\\n\\s*([a-z])", "$1 $2");

        // Remove repeated whitespace and page numbers (if matching simple isolated digits)
        String cleanedWhitespace = combinedSentences.replaceAll("[ ]{2,}", " ");
        
        // Remove isolated page number patterns on their own lines (e.g., "\n  12  \n")
        String finalClean = cleanedWhitespace.replaceAll("(?m)^\\s*\\d+\\s*$", "");

        return finalClean.trim();
    }

    private int countWords(String text) {
        if (text == null || text.trim().isEmpty()) return 0;
        return text.trim().split("\\s+").length;
    }
}
