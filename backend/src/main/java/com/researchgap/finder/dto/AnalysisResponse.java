package com.researchgap.finder.dto;

import java.util.List;

public class AnalysisResponse {
    private boolean success;
    private String summary;
    private String methodology;
    private List<String> keyContributions;
    private List<String> limitations;
    private List<String> researchGaps;
    private List<String> futureWork;
    private List<String> novelProjectIdeas;
    private List<String> keywords;
    private int confidence;
    private String errorMessage;

    public AnalysisResponse() {}

    public AnalysisResponse(boolean success, String summary, String methodology, List<String> keyContributions, 
                            List<String> limitations, List<String> researchGaps, List<String> futureWork, 
                            List<String> novelProjectIdeas, List<String> keywords, int confidence, String errorMessage) {
        this.success = success;
        this.summary = summary;
        this.methodology = methodology;
        this.keyContributions = keyContributions;
        this.limitations = limitations;
        this.researchGaps = researchGaps;
        this.futureWork = futureWork;
        this.novelProjectIdeas = novelProjectIdeas;
        this.keywords = keywords;
        this.confidence = confidence;
        this.errorMessage = errorMessage;
    }

    public boolean isSuccess() { return success; }
    public void setSuccess(boolean success) { this.success = success; }

    public String getSummary() { return summary; }
    public void setSummary(String summary) { this.summary = summary; }

    public String getMethodology() { return methodology; }
    public void setMethodology(String methodology) { this.methodology = methodology; }

    public List<String> getKeyContributions() { return keyContributions; }
    public void setKeyContributions(List<String> keyContributions) { this.keyContributions = keyContributions; }

    public List<String> getLimitations() { return limitations; }
    public void setLimitations(List<String> limitations) { this.limitations = limitations; }

    public List<String> getResearchGaps() { return researchGaps; }
    public void setResearchGaps(List<String> researchGaps) { this.researchGaps = researchGaps; }

    public List<String> getFutureWork() { return futureWork; }
    public void setFutureWork(List<String> futureWork) { this.futureWork = futureWork; }

    public List<String> getNovelProjectIdeas() { return novelProjectIdeas; }
    public void setNovelProjectIdeas(List<String> novelProjectIdeas) { this.novelProjectIdeas = novelProjectIdeas; }

    public List<String> getKeywords() { return keywords; }
    public void setKeywords(List<String> keywords) { this.keywords = keywords; }

    public int getConfidence() { return confidence; }
    public void setConfidence(int confidence) { this.confidence = confidence; }

    public String getErrorMessage() { return errorMessage; }
    public void setErrorMessage(String errorMessage) { this.errorMessage = errorMessage; }
}
