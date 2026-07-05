package com.researchgap.finder.service;

import com.researchgap.finder.dto.AnalysisResponse;
import com.researchgap.finder.dto.AnalysisResult;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

@Service
public class AnalysisService {

    private static final Logger log = LoggerFactory.getLogger(AnalysisService.class);

    private final GeminiService geminiService;
    private final GeminiResponseParser responseParser;

    // Constructor injection
    public AnalysisService(GeminiService geminiService, GeminiResponseParser responseParser) {
        this.geminiService = geminiService;
        this.responseParser = responseParser;
    }

    public AnalysisResult analyzeTextContent(String content) {
        long startTime = System.currentTimeMillis();
        log.info("Analysis Started for text payload");

        try {
            // Trigger raw Gemini text generation returning response
            AnalysisResponse response = geminiService.analyzeText(content);
            
            // Re-validate and parse in case of errors inside the response text properties
            if (response.getErrorMessage() != null) {
                // Return fallback/partial results gracefully
                double elapsedSeconds = (System.currentTimeMillis() - startTime) / 1000.0;
                String timeStr = String.format("%.1f seconds", elapsedSeconds);
                return new AnalysisResult(false, response, timeStr, response.getErrorMessage());
            }

            double elapsedSeconds = (System.currentTimeMillis() - startTime) / 1000.0;
            String timeStr = String.format("%.1f seconds", elapsedSeconds);
            log.info("Analysis Completed Successfully. Processing Time: {}", timeStr);

            return new AnalysisResult(true, response, timeStr, null);

        } catch (Exception e) {
            double elapsedSeconds = (System.currentTimeMillis() - startTime) / 1000.0;
            String timeStr = String.format("%.1f seconds", elapsedSeconds);
            log.error("Analysis failed inside AnalysisService: ", e);
            
            // Generate fallback
            AnalysisResponse fallback = new AnalysisResponse();
            fallback.setSuccess(false);
            fallback.setSummary("No summary available.");
            fallback.setMethodology("No methodology available.");
            fallback.setKeyContributions(new java.util.ArrayList<>());
            fallback.setLimitations(new java.util.ArrayList<>());
            fallback.setResearchGaps(new java.util.ArrayList<>());
            fallback.setFutureWork(new java.util.ArrayList<>());
            fallback.setNovelProjectIdeas(new java.util.ArrayList<>());
            fallback.setKeywords(new java.util.ArrayList<>());
            fallback.setConfidence(90);
            
            return new AnalysisResult(false, fallback, timeStr, e.getMessage());
        }
    }
}
