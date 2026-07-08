package com.sujal.foodies.controller;

import com.sujal.foodies.Entity.ContactIssueEntity;
import com.sujal.foodies.service.ContactIssueService;
import lombok.AllArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
@AllArgsConstructor
public class ContactIssueController {

    private final ContactIssueService contactIssueService;

    @PostMapping("/contact/raise")
    public ResponseEntity<ContactIssueEntity> raiseIssue(@RequestBody ContactIssueEntity issue, java.security.Principal principal) {
        if (principal != null && principal.getName() != null) {
            issue.setEmail(principal.getName());
        }
        ContactIssueEntity raisedIssue = contactIssueService.raiseIssue(issue);
        return new ResponseEntity<>(raisedIssue, HttpStatus.CREATED);
    }

    @GetMapping("/admin/issues")
    public ResponseEntity<List<ContactIssueEntity>> getAllIssues() {
        return new ResponseEntity<>(contactIssueService.getAllIssues(), HttpStatus.OK);
    }

    @GetMapping("/user/issues")
    public ResponseEntity<List<ContactIssueEntity>> getUserIssues(java.security.Principal principal) {
        if (principal == null) {
            return new ResponseEntity<>(HttpStatus.UNAUTHORIZED);
        }
        return new ResponseEntity<>(contactIssueService.getIssuesByEmail(principal.getName()), HttpStatus.OK);
    }

    @PatchMapping("/admin/issues/{id}")
    public ResponseEntity<ContactIssueEntity> updateIssueStatus(@PathVariable String id, @RequestParam String status) {
        ContactIssueEntity updatedIssue = contactIssueService.updateIssueStatus(id, status);
        return new ResponseEntity<>(updatedIssue, HttpStatus.OK);
    }
}
