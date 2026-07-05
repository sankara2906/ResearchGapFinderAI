package com.researchgap.finder.service;

import org.springframework.stereotype.Service;

@Service
public class PromptEngineService {

    public String buildAnalysisPrompt(String filename, String extractedText) {
        return """
            Analyze the research paper titled: "%s".
            
            Extracted text content snippet:
            ---
            %s
            ---
            
            Based on the provided text, extract key research analytics and compile the results into a single, valid JSON object with the following schema:
            {
              "summary": "Generated concise summary of the research paper.",
              "methodology": "Overview of research methods, workflow, data, and algorithms used.",
              "keyContributions": "Bullet points or paragraph detail of key contributions.",
              "limitations": "Detailed list of assumptions, bounds, or missing areas in this research.",
              "researchGaps": "Unexplored gaps, gaps in literature, or contradictions discovered.",
              "futureWork": "Specific recommended future directions.",
              "novelResearchIdeas": "New proposed project or research ideas derived from this paper.",
              "confidenceScore": 0.95,
              "qualityScore": 0.88
            }
            
            CRITICAL INSTRUCTIONS:
            1. Return ONLY the raw JSON string. Do not wrap the JSON output in markdown backticks (e.g. ```json ... ```) or add any explanation text.
            2. The JSON must be fully compliant and syntax-valid. Escape quotes correctly.
            3. If the extracted text lacks information for a particular field, generate intelligent inferences based on the title, topic context, or nearby paragraphs.
            """.formatted(filename, extractedText);
    }
}
