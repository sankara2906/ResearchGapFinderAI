package com.researchgap.finder.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.researchgap.finder.dto.AnalysisResponse;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class GeminiResponseParser {

    private static final Logger log = LoggerFactory.getLogger(GeminiResponseParser.class);
    private final ObjectMapper objectMapper = new ObjectMapper();

    public AnalysisResponse parse(String rawJson) {
        log.info("Parsing Gemini JSON Response");
        AnalysisResponse response = new AnalysisResponse();

        if (rawJson == null || rawJson.trim().isEmpty()) {
            log.warn("Empty response received from Gemini. Providing default values.");
            return buildDefaultResponse("No response content available.");
        }

        try {
            // Handle optional markdown json wrapping (e.g. ```json ... ```)
            String cleanJson = rawJson.trim();
            if (cleanJson.startsWith("```json")) {
                cleanJson = cleanJson.substring(7);
            }
            if (cleanJson.endsWith("```")) {
                cleanJson = cleanJson.substring(0, cleanJson.length() - 3);
            }
            cleanJson = cleanJson.trim();

            JsonNode root = objectMapper.readTree(cleanJson);
            log.info("JSON Parsed Successfully");

            // Validate and parse each field
            response.setSuccess(true);
            response.setSummary(getTextOrDefault(root, "summary", "No summary available."));
            response.setMethodology(getTextOrDefault(root, "methodology", "No methodology available."));
            response.setKeyContributions(getListOrDefault(root, "keyContributions"));
            response.setLimitations(getListOrDefault(root, "limitations"));
            response.setResearchGaps(getListOrDefault(root, "researchGaps"));
            response.setFutureWork(getListOrDefault(root, "futureWork"));
            response.setNovelProjectIdeas(getListOrDefault(root, "novelProjectIdeas"));
            response.setKeywords(getListOrDefault(root, "keywords"));
            
            int confidence = root.path("confidence").asInt(90);
            response.setConfidence(confidence == 0 ? 90 : confidence);
            response.setErrorMessage(null);

        } catch (Exception e) {
            log.error("Parsing Errors: Failed to parse Gemini response JSON. Raw output: {}. Error: {}", rawJson, e.getMessage());
            return buildDefaultResponse("Failed to parse AI output: " + e.getMessage());
        }

        return response;
    }

    private String getTextOrDefault(JsonNode root, String fieldName, String defaultValue) {
        JsonNode node = root.path(fieldName);
        if (node.isMissingNode() || node.isNull() || node.asText().trim().isEmpty()) {
            return defaultValue;
        }
        return node.asText().trim();
    }

    private List<String> getListOrDefault(JsonNode root, String fieldName) {
        List<String> list = new ArrayList<>();
        JsonNode node = root.path(fieldName);
        if (node.isArray()) {
            node.forEach(item -> {
                if (item != null && !item.asText().trim().isEmpty()) {
                    list.add(item.asText().trim());
                }
            });
        }
        return list;
    }

    private AnalysisResponse buildDefaultResponse(String errorDetails) {
        AnalysisResponse defaultResponse = new AnalysisResponse();
        defaultResponse.setSuccess(false);
        defaultResponse.setSummary("No summary available.");
        defaultResponse.setMethodology("No methodology available.");
        defaultResponse.setKeyContributions(new ArrayList<>());
        defaultResponse.setLimitations(new ArrayList<>());
        defaultResponse.setResearchGaps(new ArrayList<>());
        defaultResponse.setFutureWork(new ArrayList<>());
        defaultResponse.setNovelProjectIdeas(new ArrayList<>());
        defaultResponse.setKeywords(new ArrayList<>());
        defaultResponse.setConfidence(90);
        defaultResponse.setErrorMessage(errorDetails);
        return defaultResponse;
    }
}
