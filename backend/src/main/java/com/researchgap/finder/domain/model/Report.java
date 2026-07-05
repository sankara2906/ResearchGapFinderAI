package com.researchgap.finder.domain.model;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;

@Document(collection = "reports")
public class Report {
    @Id
    private String id;
    private String userId;
    private String paperId;
    private String filename;
    private String summary;
    private String methodology;
    
    private String keyContributions;
    private String limitations;
    private String researchGaps;
    private String futureWork;
    private String novelResearchIdeas;
    private String keywords;
    
    private double confidenceScore;
    private double qualityScore;
    private String processingTime;
    private LocalDateTime createdAt;

    public Report() {}

    public Report(String userId, String paperId, String filename, String summary, String methodology,
                  String keyContributions, String limitations, String researchGaps,
                  String futureWork, String novelResearchIdeas, String keywords,
                  double confidenceScore, double qualityScore, String processingTime, LocalDateTime createdAt) {
        this.userId = userId;
        this.paperId = paperId;
        this.filename = filename;
        this.summary = summary;
        this.methodology = methodology;
        this.keyContributions = keyContributions;
        this.limitations = limitations;
        this.researchGaps = researchGaps;
        this.futureWork = futureWork;
        this.novelResearchIdeas = novelResearchIdeas;
        this.keywords = keywords;
        this.confidenceScore = confidenceScore;
        this.qualityScore = qualityScore;
        this.processingTime = processingTime;
        this.createdAt = createdAt;
    }

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }

    public String getUserId() { return userId; }
    public void setUserId(String userId) { this.userId = userId; }

    public String getPaperId() { return paperId; }
    public void setPaperId(String paperId) { this.paperId = paperId; }

    public String getReportId() { return id; }
    public void setReportId(String reportId) { this.id = reportId; }

    public String getFilename() { return filename; }
    public void setFilename(String filename) { this.filename = filename; }

    public String getSummary() { return summary; }
    public void setSummary(String summary) { this.summary = summary; }

    public String getMethodology() { return methodology; }
    public void setMethodology(String methodology) { this.methodology = methodology; }

    // Helper to split a multiline string or comma-separated string into a list
    private List<String> splitToList(String fieldVal) {
        if (fieldVal == null || fieldVal.trim().isEmpty()) {
            return new ArrayList<>();
        }
        // Split by newline or semicolon/comma if appropriate
        String[] parts = fieldVal.split("\n");
        List<String> list = new ArrayList<>();
        for (String p : parts) {
            if (!p.trim().isEmpty()) {
                // Strip leading bullet marks (like "- " or "* " or "1. ")
                String clean = p.trim().replaceAll("^[\\-\\*\\d\\.\\s]+", "");
                if (!clean.isEmpty()) {
                    list.add(clean);
                }
            }
        }
        return list;
    }

    // Helper to join a list into a multiline string
    private String joinToString(List<String> list) {
        if (list == null || list.isEmpty()) {
            return "";
        }
        return String.join("\n", list);
    }

    public List<String> getKeyContributions() { return splitToList(keyContributions); }
    public void setKeyContributions(List<String> keyContributions) { this.keyContributions = joinToString(keyContributions); }
    public void setKeyContributions(String keyContributions) { this.keyContributions = keyContributions; }
    public String getKeyContributionsRaw() { return keyContributions; }

    public List<String> getLimitations() { return splitToList(limitations); }
    public void setLimitations(List<String> limitations) { this.limitations = joinToString(limitations); }
    public void setLimitations(String limitations) { this.limitations = limitations; }
    public String getLimitationsRaw() { return limitations; }

    public List<String> getResearchGaps() { return splitToList(researchGaps); }
    public void setResearchGaps(List<String> researchGaps) { this.researchGaps = joinToString(researchGaps); }
    public void setResearchGaps(String researchGaps) { this.researchGaps = researchGaps; }
    public String getResearchGapsRaw() { return researchGaps; }

    public List<String> getFutureWork() { return splitToList(futureWork); }
    public void setFutureWork(List<String> futureWork) { this.futureWork = joinToString(futureWork); }
    public void setFutureWork(String futureWork) { this.futureWork = futureWork; }
    public String getFutureWorkRaw() { return futureWork; }

    public String getNovelResearchIdeas() { return novelResearchIdeas; }
    public void setNovelResearchIdeas(String novelResearchIdeas) { this.novelResearchIdeas = novelResearchIdeas; }

    public List<String> getNovelProjectIdeas() { return splitToList(novelResearchIdeas); }
    public void setNovelProjectIdeas(List<String> novelProjectIdeas) { this.novelResearchIdeas = joinToString(novelProjectIdeas); }

    public List<String> getKeywords() {
        if (keywords == null || keywords.trim().isEmpty()) {
            return new ArrayList<>();
        }
        String[] parts = keywords.split("[,;\\n]");
        List<String> list = new ArrayList<>();
        for (String p : parts) {
            if (!p.trim().isEmpty()) {
                list.add(p.trim());
            }
        }
        return list;
    }
    public void setKeywords(List<String> keywords) {
        if (keywords == null || keywords.isEmpty()) {
            this.keywords = "";
        } else {
            this.keywords = String.join(", ", keywords);
        }
    }
    public void setKeywords(String keywords) { this.keywords = keywords; }
    public String getKeywordsRaw() { return keywords; }

    public double getConfidenceScore() { return confidenceScore; }
    public void setConfidenceScore(double confidenceScore) { this.confidenceScore = confidenceScore; }

    public double getQualityScore() { return qualityScore; }
    public void setQualityScore(double qualityScore) { this.qualityScore = qualityScore; }

    public String getProcessingTime() { return processingTime; }
    public void setProcessingTime(String processingTime) { this.processingTime = processingTime; }

    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }

    public LocalDateTime getGeneratedAt() { return createdAt; }
    public void setGeneratedAt(LocalDateTime generatedAt) { this.createdAt = generatedAt; }
}
