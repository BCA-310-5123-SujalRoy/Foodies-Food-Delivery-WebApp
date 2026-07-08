package com.sujal.foodies.service;

import java.util.List;

import org.springframework.web.multipart.MultipartFile;

import com.sujal.foodies.io.FoodRequest;
import com.sujal.foodies.io.FoodResponse;

public interface FoodService {
    String uploadFlie(MultipartFile file);

    FoodResponse addfood(FoodRequest request,MultipartFile file);

    List<FoodResponse> readFoods();

    FoodResponse readFood(String id);

    boolean deleteFile(String fileName);

    void deleteFood(String id);
} 