package com.researchgap.finder.dto;

import com.researchgap.finder.domain.model.PdfMetadata;

public class PdfExtractionResponse {
    private boolean success;
    private String fileName;
    private int pages;
    private int wordCount;
    private int characterCount;
    private String readingTime;
    private String extractionTime;
    private String text;
    private String errorMessage;

    public PdfExtractionResponse() {}

    public PdfExtractionResponse(boolean success, String fileName, int pages, int wordCount, int characterCount, String readingTime, String extractionTime, String text, String errorMessage) {
        this.success = success;
        this.fileName = fileName;
        this.pages = pages;
        this.wordCount = wordCount;
        this.characterCount = characterCount;
        this.readingTime = readingTime;
        this.extractionTime = extractionTime;
        this.text = text;
        this.errorMessage = errorMessage;
    }

    public boolean isSuccess() { return success; }
    public void setSuccess(boolean success) { this.success = success; }

    public String getFileName() { return fileName; }
    public void setFileName(String fileName) { this.fileName = fileName; }

    public int getPages() { return pages; }
    public void setPages(int pages) { this.pages = pages; }

    public int getWordCount() { return wordCount; }
    public void setWordCount(int wordCount) { this.wordCount = wordCount; }

    public int getCharacterCount() { return characterCount; }
    public void setCharacterCount(int characterCount) { this.characterCount = characterCount; }

    public String getReadingTime() { return readingTime; }
    public void setReadingTime(String readingTime) { this.readingTime = readingTime; }

    public String getExtractionTime() { return extractionTime; }
    public void setExtractionTime(String extractionTime) { this.extractionTime = extractionTime; }

    public String getText() { return text; }
    public void setText(String text) { this.text = text; }

    public String getErrorMessage() { return errorMessage; }
    public void setErrorMessage(String errorMessage) { this.errorMessage = errorMessage; }

    public static PdfExtractionResponse success(PdfMetadata metadata, String text) {
        return new PdfExtractionResponse(
            true,
            metadata.getFileName(),
            metadata.getPages(),
            metadata.getWordCount(),
            metadata.getCharacterCount(),
            metadata.getReadingTime(),
            metadata.getExtractionTime(),
            text,
            null
        );
    }

    public static PdfExtractionResponse failure(String fileName, String errorMessage) {
        return new PdfExtractionResponse(
            false,
            fileName,
            0,
            0,
            0,
            "0 min",
            "0 ms",
            "",
            errorMessage
        );
    }
}
