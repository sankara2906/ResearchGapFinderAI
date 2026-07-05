package com.researchgap.finder.controller;

import com.researchgap.finder.domain.model.Paper;
import com.researchgap.finder.domain.model.Report;
import com.researchgap.finder.domain.model.User;
import com.researchgap.finder.dto.AnalysisResult;
import com.researchgap.finder.service.AnalysisService;
import com.researchgap.finder.service.DatabaseService;
import com.researchgap.finder.service.PdfService;
import jakarta.servlet.http.HttpServletRequest;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.io.IOException;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api")
public class AnalysisController {

    private static final Logger log = LoggerFactory.getLogger(AnalysisController.class);

    private final DatabaseService databaseService;
    private final AnalysisService analysisService;
    private final PdfService pdfService;

    // Constructor injection
    public AnalysisController(DatabaseService databaseService, AnalysisService analysisService, PdfService pdfService) {
        this.databaseService = databaseService;
        this.analysisService = analysisService;
        this.pdfService = pdfService;
    }

    public static class AnalysisRequest {
        private String paperId;
        private String text;

        public AnalysisRequest() {}
        public AnalysisRequest(String paperId, String text) {
            this.paperId = paperId;
            this.text = text;
        }

        public String getPaperId() { return paperId; }
        public void setPaperId(String paperId) { this.paperId = paperId; }

        public String getText() { return text; }
        public void setText(String text) { this.text = text; }
    }

    @PostMapping("/analyze")
    public ResponseEntity<?> analyze(@RequestBody AnalysisRequest requestBody, HttpServletRequest request) {
        User user = (User) request.getAttribute("authenticatedUser");
        
        // 1. Text-based direct analysis flow (Gemini AI prompt extraction returning DTO)
        if (requestBody.getText() != null && !requestBody.getText().trim().isEmpty()) {
            log.info("Analysis triggered via direct text extraction payload");
            String content = requestBody.getText();
            String truncatedContent = content.length() > 12000 ? content.substring(0, 12000) : content;
            
            AnalysisResult result = analysisService.analyzeTextContent(truncatedContent);
            return ResponseEntity.ok(result);
        }

        // 2. Legacy paperId database lookup flow
        String paperId = requestBody.getPaperId();
        if (paperId == null || paperId.trim().isEmpty()) {
            return ResponseEntity.badRequest().body(Map.of("message", "Either paperId or text is required"));
        }

        // Demo Bypass
        if (paperId.equals("demo")) {
            // Simply map database mock actions cleanly
            Report demoReport = new Report();
            demoReport.setFilename("demo_paper.pdf");
            demoReport.setSummary("Demo summary");
            demoReport.setUserId(user.getId());
            Report savedDemoReport = databaseService.saveReport(demoReport);
            return ResponseEntity.ok(savedDemoReport);
        }

        Optional<Paper> paperOpt = databaseService.findPaperById(paperId);
        if (paperOpt.isEmpty()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(Map.of("message", "Paper not found"));
        }

        Paper paper = paperOpt.get();

        // Security check: ensure paper belongs to the authenticated user
        if (!paper.getUserId().equals(user.getId())) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN).body(Map.of("message", "You do not have permission to analyze this paper"));
        }

        try {
            String rawContent = pdfService.extractText(paper.getFilePath());
            String truncatedContent = rawContent.length() > 12000 ? rawContent.substring(0, 12000) : rawContent;

            // Trigger mapping
            AnalysisResult result = analysisService.analyzeTextContent(truncatedContent);
            return ResponseEntity.ok(result);

        } catch (IOException e) {
            log.error("File read failed, proceeding with generic analysis fallback: {}", e.getMessage());
            AnalysisResult errorResult = analysisService.analyzeTextContent("Fallback content: file read error");
            return ResponseEntity.ok(errorResult);
        }
    }
}
