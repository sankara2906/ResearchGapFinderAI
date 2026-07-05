package com.researchgap.finder.service;

import com.researchgap.finder.config.PdfConfig;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

@Service
public class PdfValidationService {

    public void validate(MultipartFile file) {
        if (file == null || file.isEmpty()) {
            throw new IllegalArgumentException("Uploaded file is empty");
        }

        // Check Content Type & Filename Extension
        String contentType = file.getContentType();
        String originalFilename = file.getOriginalFilename();
        
        boolean isPdf = (contentType != null && contentType.equalsIgnoreCase("application/pdf")) 
                || (originalFilename != null && originalFilename.toLowerCase().endsWith(".pdf"));

        if (!isPdf) {
            throw new IllegalArgumentException("Invalid file format. Only PDF files are supported");
        }

        // Size validation
        if (file.getSize() > PdfConfig.MAX_FILE_SIZE_BYTES) {
            throw new IllegalArgumentException("File size exceeds the 25 MB limit");
        }
    }
}
