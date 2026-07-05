package com.researchgap.finder.service;

import org.springframework.stereotype.Service;

@Service
public class PromptService {

    public String buildPrompt(String extractedText) {
        return """
            You are an expert academic research assistant.
            Analyze the following research paper carefully.
            Your task is to understand the paper completely and generate a professional academic analysis.
            Return ONLY valid JSON.
            Do not include markdown.
            Do not include explanations outside JSON.

            Analyze the paper and generate:
            1. Research Summary
            2. Research Methodology
            3. Key Contributions
            4. Limitations
            5. Research Gaps
            6. Future Research Directions
            7. Novel Project Ideas inspired by this paper
            8. Keywords
            9. Confidence Score (0-100)

            Expected JSON schema format:
            {
              "summary": "String detailing the summary",
              "methodology": "String detailing the methodology",
              "keyContributions": ["String contribution 1", "String contribution 2"],
              "limitations": ["String limitation 1", "String limitation 2"],
              "researchGaps": ["String gap 1", "String gap 2"],
              "futureWork": ["String direction 1", "String direction 2"],
              "novelProjectIdeas": ["String project idea 1", "String project idea 2"],
              "keywords": ["Keyword1", "Keyword2"],
              "confidence": 98
            }

            Research Paper Text:
            ---
            %s
            ---
            """.formatted(extractedText);
    }
}
