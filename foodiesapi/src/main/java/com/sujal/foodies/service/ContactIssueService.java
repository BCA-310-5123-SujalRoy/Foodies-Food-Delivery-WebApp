package com.sujal.foodies.service;

import com.sujal.foodies.Entity.ContactIssueEntity;
import com.sujal.foodies.repository.ContactIssueRepository;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
@AllArgsConstructor
public class ContactIssueService {

    private final ContactIssueRepository contactIssueRepository;

    public ContactIssueEntity raiseIssue(ContactIssueEntity issue) {
        issue.setStatus("Open");
        issue.setCreatedAt(LocalDateTime.now());
        return contactIssueRepository.save(issue);
    }

    public List<ContactIssueEntity> getAllIssues() {
        return contactIssueRepository.findAll();
    }

    public List<ContactIssueEntity> getIssuesByEmail(String email) {
        return contactIssueRepository.findByEmail(email);
    }

    public ContactIssueEntity updateIssueStatus(String id, String status) {
        Optional<ContactIssueEntity> existingIssue = contactIssueRepository.findById(id);
        if (existingIssue.isPresent()) {
            ContactIssueEntity issue = existingIssue.get();
            issue.setStatus(status);
            return contactIssueRepository.save(issue);
        }
        throw new RuntimeException("Issue not found");
    }
}
