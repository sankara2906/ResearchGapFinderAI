# Google Gemini API Integration Guide

This guide maps out the prompt templates, expected formats, and API configurations to connect the application backend to Google Gemini.

---

## 📌 Gemini Model Options
* For development / high speed: `gemini-1.5-flash`
* For complex reasoning / literature synthesis: `gemini-1.5-pro` (handles larger contexts and deeper semantic understanding)

---

## 💬 Prompt Engineering Blueprint

Prompt sent to the model to extract and taxonomy gaps:

```text
System Prompt:
You are an expert research analyst assistant. Your task is to evaluate the provided text of a research paper and output structured analysis reporting identified gaps.

User Input:
Provide analysis in JSON format based on the following research paper data.
=========================================
Title: {PAPER_TITLE}
Abstract: {PAPER_ABSTRACT}
Body Text / Discussion: {PAPER_BODY_TEXT}
=========================================

Analyze the paper and return a JSON object with the following fields:
{
  "summary": "Brief summary of the paper contributions.",
  "gaps": [
    {
      "title": "Title of the identified gap",
      "category": "Choose from: METHODOLOGICAL, GEOGRAPHICAL, SYSTEMIC, TEMPORAL, CONCEPTUAL",
      "description": "Elaborative description of what was missed, lacking, or unexplored.",
      "confidenceScore": "Float confidence score between 0.0 and 1.0 (indicating evidence strength)",
      "proposedFutureWork": "Specific proposal to address or overcome this gap."
    }
  ]
}

Response formatting requirement: Return ONLY a valid, parseable JSON block. Do not include markdown code block characters like ```json.
```

---

## 🛠️ Handling Token Limitations & Large Documents
PDF files can contain a high volume of text (exceeding standard token limits). The backend should employ:
1. **Targeted Extraction:** Extract only the Abstract, Introduction, Limitations/Discussions, and Future Work sections if the overall paper text exceeds 100,000 characters.
2. **Chunking & MapReduce:** If synthesizing multiple papers, run individual summaries through Gemini, then instruct Gemini to compare/merge the individual summaries to identify missing alignments between papers.
