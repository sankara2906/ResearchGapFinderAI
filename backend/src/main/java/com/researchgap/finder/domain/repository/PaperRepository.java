package com.researchgap.finder.domain.repository;

import com.researchgap.finder.domain.model.Paper;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface PaperRepository extends MongoRepository<Paper, String> {
    List<Paper> findByUserId(String userId);
}
