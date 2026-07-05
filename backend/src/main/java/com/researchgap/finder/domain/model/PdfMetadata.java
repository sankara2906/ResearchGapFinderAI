package com.researchgap.finder.domain.model;

public class PdfMetadata {
    private String fileName;
    private long fileSize;
    private int pages;
    private int wordCount;
    private int characterCount;
    private String readingTime;
    private String extractionTime;

    public PdfMetadata() {}

    public PdfMetadata(String fileName, long fileSize, int pages, int wordCount, int characterCount, String readingTime, String extractionTime) {
        this.fileName = fileName;
        this.fileSize = fileSize;
        this.pages = pages;
        this.wordCount = wordCount;
        this.characterCount = characterCount;
        this.readingTime = readingTime;
        this.extractionTime = extractionTime;
    }

    public String getFileName() { return fileName; }
    public void setFileName(String fileName) { this.fileName = fileName; }

    public long getFileSize() { return fileSize; }
    public void setFileSize(long fileSize) { this.fileSize = fileSize; }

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
}
