package com.researchgap.finder.config;

import org.springframework.context.annotation.Configuration;

@Configuration
public class PdfConfig {
    // Config details for limits
    public static final long MAX_FILE_SIZE_BYTES = 25 * 1024 * 1024; // 25 MB
    public static final int ESTIMATED_WPM = 250; // Reading speed estimation (words per minute)
}
