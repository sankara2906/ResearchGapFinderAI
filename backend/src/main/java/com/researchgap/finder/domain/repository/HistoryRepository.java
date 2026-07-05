package com.researchgap.finder.domain.repository;

import com.researchgap.finder.domain.model.HistoryEntry;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface HistoryRepository extends MongoRepository<HistoryEntry, String> {
    List<HistoryEntry> findByUserIdOrderByAnalysisDateDesc(String userId);
    void deleteByReportId(String reportId);
}
