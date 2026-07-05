package com.researchgap.finder.service;

import com.researchgap.finder.domain.model.Report;
import com.researchgap.finder.domain.repository.ReportRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.Optional;

@Service
public class ReportService {

    private final ReportRepository reportRepository;
    private final HistoryService historyService;

    public ReportService(ReportRepository reportRepository, HistoryService historyService) {
        this.reportRepository = reportRepository;
        this.historyService = historyService;
    }

    public Report saveReport(Report report) {
        if (report.getCreatedAt() == null) {
            report.setCreatedAt(LocalDateTime.now());
        }
        Report savedReport = reportRepository.save(report);
        
        // Automatically create history log record on save
        historyService.addHistoryEntry(
            savedReport.getUserId(),
            savedReport.getId(),
            savedReport.getFilename()
        );
        return savedReport;
    }

    public Optional<Report> getReportById(String id) {
        return reportRepository.findById(id);
    }

    public void deleteReport(String id) {
        reportRepository.deleteById(id);
        historyService.deleteHistoryByReportId(id);
    }
}
