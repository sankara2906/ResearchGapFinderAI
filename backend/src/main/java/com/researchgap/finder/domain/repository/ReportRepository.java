package com.researchgap.finder.domain.repository;

import com.researchgap.finder.domain.model.Report;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ReportRepository extends MongoRepository<Report, String> {
    List<Report> findByUserId(String userId);
    List<Report> findByUserIdOrderByCreatedAtDesc(String userId);
    long countByUserId(String userId);
}
