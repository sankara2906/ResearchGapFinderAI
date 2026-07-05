package com.researchgap.finder.service;

import com.researchgap.finder.domain.model.HistoryEntry;
import com.researchgap.finder.domain.repository.HistoryRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
public class HistoryService {

    private final HistoryRepository historyRepository;

    public HistoryService(HistoryRepository historyRepository) {
        this.historyRepository = historyRepository;
    }

    public List<HistoryEntry> getUserHistory(String userId) {
        return historyRepository.findByUserIdOrderByAnalysisDateDesc(userId);
    }

    public HistoryEntry addHistoryEntry(String userId, String reportId, String paperTitle) {
        HistoryEntry entry = new HistoryEntry();
        entry.setUserId(userId);
        entry.setReportId(reportId);
        entry.setPaperTitle(paperTitle);
        entry.setAnalysisDate(LocalDateTime.now());
        entry.setStatus("COMPLETED");
        return historyRepository.save(entry);
    }

    public void deleteHistoryByReportId(String reportId) {
        historyRepository.deleteByReportId(reportId);
    }

    /**
     * Delete a single history entry by its own document ID.
     * Throws SecurityException if the entry does not belong to the requesting user.
     */
    public void deleteHistoryEntry(String entryId, String userId) {
        Optional<HistoryEntry> entryOpt = historyRepository.findById(entryId);
        if (entryOpt.isEmpty()) {
            throw new RuntimeException("History entry not found: " + entryId);
        }
        HistoryEntry entry = entryOpt.get();
        if (!entry.getUserId().equals(userId)) {
            throw new SecurityException("You do not have permission to delete this history entry");
        }
        historyRepository.deleteById(entryId);
    }
}
