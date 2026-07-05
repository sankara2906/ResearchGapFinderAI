package com.researchgap.finder.controller;

import com.researchgap.finder.domain.model.Paper;
import com.researchgap.finder.domain.model.User;
import com.researchgap.finder.domain.repository.PaperRepository;
import jakarta.servlet.http.HttpServletRequest;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;


import java.io.File;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.time.LocalDateTime;
import java.util.Map;

@RestController
@SecurityRequirement(name = "BearerAuth")
@RequestMapping("/api")
public class PaperController {

    @Autowired
    private com.researchgap.finder.service.DatabaseService databaseService;

    private static final String UPLOAD_DIR = "uploads";

    @Operation(summary = "Upload a PDF paper")
@PostMapping(value = "/upload", consumes = "multipart/form-data")
public ResponseEntity<?> uploadFile(@Parameter(description = "PDF file", required = true) @RequestPart("file") MultipartFile file, HttpServletRequest request) {
        User user = (User) request.getAttribute("authenticatedUser");
        
        if (file.isEmpty()) {
            return ResponseEntity.badRequest().body(Map.of("message", "File is empty"));
        }

        try {
            // Create uploads directory if it doesn't exist
            File directory = new File(UPLOAD_DIR);
            if (!directory.exists()) {
                directory.mkdirs();
            }

            // Generate clean target file path
            String originalFilename = file.getOriginalFilename();
            String cleanFilename = System.currentTimeMillis() + "_" + (originalFilename != null ? originalFilename.replaceAll("\\s+", "_") : "paper.pdf");
            Path path = Paths.get(UPLOAD_DIR, cleanFilename);
            Files.write(path, file.getBytes());

            // Save Paper metadata to DB
            Paper paper = new Paper();
            paper.setUserId(user.getId());
            paper.setFilename(originalFilename);
            paper.setFilePath(path.toString());
            paper.setFileSize(file.getSize());
            paper.setUploadedAt(LocalDateTime.now());

            Paper savedPaper = databaseService.savePaper(paper);

            return ResponseEntity.ok(Map.of(
                    "message", "File uploaded successfully",
                    "paperId", savedPaper.getId()
            ));

        } catch (IOException e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(Map.of("message", "Could not upload file: " + e.getMessage()));
        }
    }
}
