package com.researchgap.finder.controller;

import com.researchgap.finder.dto.PdfExtractionResponse;
import com.researchgap.finder.service.PdfExtractionService;
import com.researchgap.finder.service.PdfValidationService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

@RestController
@RequestMapping("/api/pdf")
public class PdfController {

    private static final Logger log = LoggerFactory.getLogger(PdfController.class);

    private final PdfValidationService validationService;
    private final PdfExtractionService extractionService;

    // Constructor injection
    public PdfController(PdfValidationService validationService, PdfExtractionService extractionService) {
        this.validationService = validationService;
        this.extractionService = extractionService;
    }

    @PostMapping("/extract")
    public ResponseEntity<PdfExtractionResponse> extractPdfText(@RequestParam("file") MultipartFile file) {
        String filename = file != null ? file.getOriginalFilename() : "unknown.pdf";
        
        try {
            // 1. Validation
            validationService.validate(file);

            // 2. Extraction
            PdfExtractionService.ExtractionResult result = extractionService.extractText(file);

            // 3. Success Response
            return ResponseEntity.ok(PdfExtractionResponse.success(result.metadata(), result.text()));

        } catch (IllegalArgumentException e) {
            log.warn("Validation error uploading PDF {}: {}", filename, e.getMessage());
            return ResponseEntity.badRequest()
                    .body(PdfExtractionResponse.failure(filename, e.getMessage()));

        } catch (Exception e) {
            log.error("Exception extracting PDF text for file {}: ", filename, e);
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(PdfExtractionResponse.failure(filename, "Text extraction failed: " + e.getMessage()));
        }
    }
}
