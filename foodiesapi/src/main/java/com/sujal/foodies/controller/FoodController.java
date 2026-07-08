package com.sujal.foodies.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.server.ResponseStatusException;

import com.sujal.foodies.io.FoodRequest;
import com.sujal.foodies.io.FoodResponse;
import com.sujal.foodies.service.FoodService;

import lombok.AllArgsConstructor;
import tools.jackson.core.JacksonException;
import tools.jackson.databind.ObjectMapper;


@RestController
@RequestMapping("/api/foods")
@AllArgsConstructor
@CrossOrigin("*")
public class FoodController {

    private final FoodService foodService;
    private final ObjectMapper objectMapper;


    @PostMapping()
    public FoodResponse addFood(@RequestPart("food") String foodString, @RequestPart("file") MultipartFile file){
        FoodRequest request;

        try{
            request = objectMapper.readValue(foodString, FoodRequest.class); 
        }catch(JacksonException ex){
           throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Invalid JSON format"); 
        }

        return foodService.addfood(request, file);
    }

    @GetMapping
    public List<FoodResponse> readFoods(){
        return foodService.readFoods();
    }

    @GetMapping("/{id}")
    public FoodResponse readFood(@PathVariable String id){
        return foodService.readFood(id);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteFood(@PathVariable String id){
        foodService.deleteFood(id);
    }
}




