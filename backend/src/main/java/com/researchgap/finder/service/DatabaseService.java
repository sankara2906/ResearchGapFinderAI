package com.researchgap.finder.service;

import com.researchgap.finder.domain.model.Paper;
import com.researchgap.finder.domain.model.Report;
import com.researchgap.finder.domain.model.User;
import com.researchgap.finder.domain.repository.PaperRepository;
import com.researchgap.finder.domain.repository.ReportRepository;
import com.researchgap.finder.domain.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import jakarta.annotation.PostConstruct;
import java.util.*;
import java.util.concurrent.ConcurrentHashMap;

@Service
public class DatabaseService {

    @Autowired(required = false)
    private UserRepository userRepository;

    @Autowired(required = false)
    private PaperRepository paperRepository;

    @Autowired(required = false)
    private ReportRepository reportRepository;

    // In-memory fallback maps (used only if MongoDB repository is unavailable)
    private final Map<String, User> usersMap = new ConcurrentHashMap<>();
    private final Map<String, Paper> papersMap = new ConcurrentHashMap<>();
    private final Map<String, Report> reportsMap = new ConcurrentHashMap<>();

    @PostConstruct
    public void init() {
        try {
            if (userRepository != null) {
                userRepository.count();
                System.out.println(">>> MongoDB connection verified. Operating in persistence mode.");
            }
        } catch (Exception e) {
            System.err.println(">>> MongoDB connection failed. Operating in In‑Memory mode: " + e.getMessage());
        }
    }

    public boolean isMongoActive() {
        try {
            if (userRepository != null) {
                userRepository.count();
                return true;
            }
        } catch (Exception ignored) {}
        return false;
    }

    public Optional<User> findUserByEmail(String email) {
        if (userRepository != null) {
            try {
                Optional<User> opt = userRepository.findByEmail(email);
                if (opt.isPresent()) {
                    return opt;
                }
            } catch (Exception e) {
                System.err.println("Error accessing UserRepository: " + e.getMessage());
            }
        }
        return findUserByEmailFallback(email);
    }

    private Optional<User> findUserByEmailFallback(String email) {
        return usersMap.values().stream()
                .filter(u -> u.getEmail().equalsIgnoreCase(email))
                .findFirst();
    }

    public Optional<User> findUserById(String id) {
        if (userRepository != null) {
            try {
                return userRepository.findById(id);
            } catch (Exception e) {
                System.err.println("Error accessing UserRepository by ID: " + e.getMessage());
            }
        }
        return Optional.ofNullable(usersMap.get(id));
    }

    public User saveUser(User user) {
        if (user.getId() == null) {
            user.setId(UUID.randomUUID().toString());
        }
        if (userRepository != null) {
            try {
                return userRepository.save(user);
            } catch (Exception e) {
                System.err.println("Error saving user via repository: " + e.getMessage());
            }
        }
        usersMap.put(user.getId(), user);
        return user;
    }

    public Optional<Paper> findPaperById(String id) {
        if (paperRepository != null) {
            try {
                return paperRepository.findById(id);
            } catch (Exception e) {
                System.err.println("Error accessing PaperRepository: " + e.getMessage());
            }
        }
        return Optional.ofNullable(papersMap.get(id));
    }

    public Paper savePaper(Paper paper) {
        if (paper.getId() == null) {
            paper.setId(UUID.randomUUID().toString());
        }
        if (paperRepository != null) {
            try {
                return paperRepository.save(paper);
            } catch (Exception e) {
                System.err.println("Error saving paper via repository: " + e.getMessage());
            }
        }
        papersMap.put(paper.getId(), paper);
        return paper;
    }

    public Report saveReport(Report report) {
        if (report.getId() == null) {
            report.setId(UUID.randomUUID().toString());
        }
        if (reportRepository != null) {
            try {
                return reportRepository.save(report);
            } catch (Exception e) {
                System.err.println("Error saving report via repository: " + e.getMessage());
            }
        }
        reportsMap.put(report.getId(), report);
        return report;
    }

    public Optional<Report> findReportById(String id) {
        if (reportRepository != null) {
            try {
                return reportRepository.findById(id);
            } catch (Exception e) {
                System.err.println("Error accessing ReportRepository: " + e.getMessage());
            }
        }
        return Optional.ofNullable(reportsMap.get(id));
    }

    public List<Report> findReportsByUserId(String userId) {
        if (reportRepository != null) {
            try {
                return reportRepository.findByUserIdOrderByCreatedAtDesc(userId);
            } catch (Exception e) {
                System.err.println("Error fetching reports by user: " + e.getMessage());
            }
        }
        return findReportsByUserIdFallback(userId);
    }

    private List<Report> findReportsByUserIdFallback(String userId) {
        List<Report> list = new ArrayList<>();
        for (Report r : reportsMap.values()) {
            if (r.getUserId() != null && r.getUserId().equals(userId)) {
                list.add(r);
            }
        }
        list.sort((a, b) -> {
            if (a.getCreatedAt() == null || b.getCreatedAt() == null) return 0;
            return b.getCreatedAt().compareTo(a.getCreatedAt());
        });
        return list;
    }

    public void deleteReportById(String id) {
        if (reportRepository != null) {
            try {
                reportRepository.deleteById(id);
            } catch (Exception e) {
                reportsMap.remove(id);
            }
        } else {
            reportsMap.remove(id);
        }
    }
}
