package com.researchgap.finder.controller;

import com.researchgap.finder.domain.model.Report;
import com.researchgap.finder.domain.model.User;
import com.researchgap.finder.service.PdfExportService;
import com.researchgap.finder.service.ReportService;
import jakarta.servlet.http.HttpServletRequest;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/report")
public class ReportController {

    private static final Logger log = LoggerFactory.getLogger(ReportController.class);

    private final ReportService reportService;
    private final PdfExportService pdfExportService;

    public ReportController(ReportService reportService, PdfExportService pdfExportService) {
        this.reportService = reportService;
        this.pdfExportService = pdfExportService;
    }

    @PostMapping("/save")
    public ResponseEntity<?> saveReport(@RequestBody Report report, HttpServletRequest request) {
        User user = (User) request.getAttribute("authenticatedUser");
        if (report == null) {
            return ResponseEntity.badRequest().body(Map.of("message", "Report content is required"));
        }

        report.setUserId(user.getId());
        report.setGeneratedAt(LocalDateTime.now());
        
        Report savedReport = reportService.saveReport(report);
        return ResponseEntity.ok(savedReport);
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> getReport(@PathVariable("id") String id, HttpServletRequest request) {
        User user = (User) request.getAttribute("authenticatedUser");
        Optional<Report> reportOpt = reportService.getReportById(id);

        if (reportOpt.isEmpty()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(Map.of("message", "Report not found"));
        }

        Report report = reportOpt.get();
        if (!report.getUserId().equals(user.getId())) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN).body(Map.of("message", "You do not have permission to access this report"));
        }

        return ResponseEntity.ok(report);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteReport(@PathVariable("id") String id, HttpServletRequest request) {
        User user = (User) request.getAttribute("authenticatedUser");
        Optional<Report> reportOpt = reportService.getReportById(id);

        if (reportOpt.isEmpty()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(Map.of("message", "Report not found"));
        }

        Report report = reportOpt.get();
        if (!report.getUserId().equals(user.getId())) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN).body(Map.of("message", "You do not have permission to delete this report"));
        }

        reportService.deleteReport(id);
        return ResponseEntity.ok(Map.of("message", "Report deleted successfully"));
    }

    @GetMapping("/download/{id}")
    public ResponseEntity<?> downloadReport(@PathVariable("id") String id, HttpServletRequest request) {
        User user = (User) request.getAttribute("authenticatedUser");
        Optional<Report> reportOpt = reportService.getReportById(id);

        if (reportOpt.isEmpty()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(Map.of("message", "Report not found"));
        }

        Report report = reportOpt.get();
        if (!report.getUserId().equals(user.getId())) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN).body(Map.of("message", "You do not have permission to download this report"));
        }

        try {
            byte[] pdfBytes = pdfExportService.exportReportToPdf(report);

            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.APPLICATION_PDF);
            String filename = "Report_" + report.getFilename().replaceAll("\\s+", "_");
            headers.setContentDispositionFormData("attachment", filename);
            headers.setCacheControl("must-revalidate, post-check=0, pre-check=0");

            return new ResponseEntity<>(pdfBytes, headers, HttpStatus.OK);

        } catch (Exception e) {
            log.error("Failed to generate PDF download for report ID: {}", id, e);
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(Map.of("message", "Failed to export PDF report: " + e.getMessage()));
        }
    }
}
