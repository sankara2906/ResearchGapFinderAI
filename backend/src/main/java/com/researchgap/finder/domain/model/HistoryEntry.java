package com.researchgap.finder.domain.model;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import java.time.LocalDateTime;

@Document(collection = "history")
public class HistoryEntry {
    @Id
    private String id;
    private String userId;
    private String reportId;
    private String paperTitle;
    private LocalDateTime analysisDate;
    private String status; // "COMPLETED"

    public HistoryEntry() {}

    public HistoryEntry(String id, String userId, String reportId, String paperTitle, LocalDateTime analysisDate, String status) {
        this.id = id;
        this.userId = userId;
        this.reportId = reportId;
        this.paperTitle = paperTitle;
        this.analysisDate = analysisDate;
        this.status = status;
    }

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }

    public String getUserId() { return userId; }
    public void setUserId(String userId) { this.userId = userId; }

    public String getReportId() { return reportId; }
    public void setReportId(String reportId) { this.reportId = reportId; }

    public String getPaperTitle() { return paperTitle; }
    public void setPaperTitle(String paperTitle) { this.paperTitle = paperTitle; }

    public LocalDateTime getAnalysisDate() { return analysisDate; }
    public void setAnalysisDate(LocalDateTime analysisDate) { this.analysisDate = analysisDate; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
}
