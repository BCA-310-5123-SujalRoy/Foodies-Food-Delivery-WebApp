package com.sujal.foodies.repository;

import com.sujal.foodies.Entity.ContactIssueEntity;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ContactIssueRepository extends MongoRepository<ContactIssueEntity, String> {
    List<ContactIssueEntity> findByEmail(String email);
}
