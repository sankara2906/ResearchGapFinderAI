package com.researchgap.finder.dto;

public class AnalysisResult {
    private boolean success;
    private AnalysisResponse analysis;
    private String processingTime;
    private String errorMessage;

    public AnalysisResult() {}

    public AnalysisResult(boolean success, AnalysisResponse analysis, String processingTime, String errorMessage) {
        this.success = success;
        this.analysis = analysis;
        this.processingTime = processingTime;
        this.errorMessage = errorMessage;
    }

    public boolean isSuccess() { return success; }
    public void setSuccess(boolean success) { this.success = success; }

    public AnalysisResponse getAnalysis() { return analysis; }
    public void setAnalysis(AnalysisResponse analysis) { this.analysis = analysis; }

    public String getProcessingTime() { return processingTime; }
    public void setProcessingTime(String processingTime) { this.processingTime = processingTime; }

    public String getErrorMessage() { return errorMessage; }
    public void setErrorMessage(String errorMessage) { this.errorMessage = errorMessage; }
}
