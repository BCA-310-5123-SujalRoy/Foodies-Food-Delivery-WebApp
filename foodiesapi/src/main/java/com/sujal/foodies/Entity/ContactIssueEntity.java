package com.sujal.foodies.Entity;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.LocalDateTime;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
@Document(collection = "contact_issues")
public class ContactIssueEntity {
    @Id
    private String id;
    private String firstName;
    private String lastName;
    private String email;
    private String message;
    private String status;
    private LocalDateTime createdAt;
}
