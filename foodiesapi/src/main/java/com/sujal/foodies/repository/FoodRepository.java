package com.sujal.foodies.repository;

import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import com.sujal.foodies.Entity.FoodEntity;

@Repository
public interface FoodRepository extends MongoRepository<FoodEntity,String>{
}
