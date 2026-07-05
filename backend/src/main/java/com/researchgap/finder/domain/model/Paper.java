package com.researchgap.finder.domain.model;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import java.time.LocalDateTime;

@Document(collection = "papers")
public class Paper {
    @Id
    private String id;
    private String userId;
    private String paperTitle;
    private String originalFileName;
    private long fileSize;
    private int numberOfPages;
    private int wordCount;
    private LocalDateTime uploadDate;
    private String storagePath;

    public Paper() {}

    public Paper(String id, String userId, String paperTitle, String originalFileName, long fileSize, int numberOfPages, int wordCount, LocalDateTime uploadDate, String storagePath) {
        this.id = id;
        this.userId = userId;
        this.paperTitle = paperTitle;
        this.originalFileName = originalFileName;
        this.fileSize = fileSize;
        this.numberOfPages = numberOfPages;
        this.wordCount = wordCount;
        this.uploadDate = uploadDate;
        this.storagePath = storagePath;
    }

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }

    public String getUserId() { return userId; }
    public void setUserId(String userId) { this.userId = userId; }

    public String getPaperTitle() { return paperTitle; }
    public void setPaperTitle(String paperTitle) { this.paperTitle = paperTitle; }

    public String getOriginalFileName() { return originalFileName; }
    public void setOriginalFileName(String originalFileName) { this.originalFileName = originalFileName; }

    public long getFileSize() { return fileSize; }
    public void setFileSize(long fileSize) { this.fileSize = fileSize; }

    public int getNumberOfPages() { return numberOfPages; }
    public void setNumberOfPages(int numberOfPages) { this.numberOfPages = numberOfPages; }

    public int getWordCount() { return wordCount; }
    public void setWordCount(int wordCount) { this.wordCount = wordCount; }

    public LocalDateTime getUploadDate() { return uploadDate; }
    public void setUploadDate(LocalDateTime uploadDate) { this.uploadDate = uploadDate; }

    public String getStoragePath() { return storagePath; }
    public void setStoragePath(String storagePath) { this.storagePath = storagePath; }

    // Backwards Compatibility Getter/Setter Aliases for existing controllers
    public String getFilename() { return originalFileName != null ? originalFileName : paperTitle; }
    public void setFilename(String filename) { this.originalFileName = filename; this.paperTitle = filename; }

    public String getFilePath() { return storagePath; }
    public void setFilePath(String filePath) { this.storagePath = filePath; }

    public LocalDateTime getUploadedAt() { return uploadDate; }
    public void setUploadedAt(LocalDateTime uploadedAt) { this.uploadDate = uploadedAt; }
}
