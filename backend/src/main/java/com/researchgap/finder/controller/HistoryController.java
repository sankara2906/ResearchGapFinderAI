package com.researchgap.finder.controller;

import com.researchgap.finder.domain.model.HistoryEntry;
import com.researchgap.finder.domain.model.User;
import com.researchgap.finder.service.HistoryService;
import jakarta.servlet.http.HttpServletRequest;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api")
public class HistoryController {

    private final HistoryService historyService;

    public HistoryController(HistoryService historyService) {
        this.historyService = historyService;
    }

    /**
     * GET /api/history
     * Returns the authenticated user's history entries ordered by date descending.
     */
    @GetMapping("/history")
    public ResponseEntity<List<HistoryEntry>> getHistory(HttpServletRequest request) {
        User user = (User) request.getAttribute("authenticatedUser");
        List<HistoryEntry> history = historyService.getUserHistory(user.getId());
        return ResponseEntity.ok(history);
    }

    /**
     * DELETE /api/history/{id}
     * Deletes a single history entry by its own ID (not the reportId).
     */
    @DeleteMapping("/history/{id}")
    public ResponseEntity<?> deleteHistoryEntry(
            @PathVariable("id") String id,
            HttpServletRequest request) {
        User user = (User) request.getAttribute("authenticatedUser");

        try {
            historyService.deleteHistoryEntry(id, user.getId());
            return ResponseEntity.ok(Map.of("message", "History entry deleted successfully"));
        } catch (SecurityException se) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN)
                    .body(Map.of("message", se.getMessage()));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(Map.of("message", "History entry not found"));
        }
    }
}
