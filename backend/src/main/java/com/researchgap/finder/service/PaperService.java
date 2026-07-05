package com.researchgap.finder.service;

import com.researchgap.finder.domain.model.Paper;
import com.researchgap.finder.domain.repository.PaperRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class PaperService {

    private final PaperRepository paperRepository;

    public PaperService(PaperRepository paperRepository) {
        this.paperRepository = paperRepository;
    }

    public Paper savePaper(Paper paper) {
        return paperRepository.save(paper);
    }

    public Optional<Paper> getPaperById(String id) {
        return paperRepository.findById(id);
    }

    public List<Paper> getPapersByUserId(String userId) {
        return paperRepository.findByUserId(userId);
    }

    public void deletePaper(String id) {
        paperRepository.deleteById(id);
    }
}
