package com.sujal.foodies.service;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.server.ResponseStatusException;

import com.sujal.foodies.Entity.FoodEntity;
import com.sujal.foodies.io.FoodRequest;
import com.sujal.foodies.io.FoodResponse;
import com.sujal.foodies.repository.FoodRepository;

import lombok.AllArgsConstructor;

@Service
@AllArgsConstructor
public class FoodServiceImpl implements FoodService{
    
   private final FoodRepository foodRepository;


    @Override
   public String uploadFlie(MultipartFile file) {
        try{
            String UPLOAD_DIR = "uploads/";
            Files.createDirectories(Paths.get(UPLOAD_DIR));

            String originalFileName = file.getOriginalFilename();

            String extension = "";
            if (originalFileName != null && originalFileName.contains(".")) {
                extension = originalFileName.substring(originalFileName.lastIndexOf("."));
            }

            String fileName = UUID.randomUUID() + extension;
            
            Path filePath = Paths.get(UPLOAD_DIR,fileName);

            Files.copy(
                file.getInputStream(),
                filePath,
                StandardCopyOption.REPLACE_EXISTING
            );

            return "http://localhost:8080/uploads/"+fileName;
        }catch(IOException ex){

            throw new ResponseStatusException(HttpStatus.INTERNAL_SERVER_ERROR,"File Upload Failed");
        }
   }

   @Override
   public FoodResponse addfood(FoodRequest request, MultipartFile file) {
        FoodEntity foodEntity = convertToEntity(request);

        String imageUrl = uploadFlie(file);

        foodEntity.setImageUrl(imageUrl);

        foodEntity = foodRepository.save(foodEntity);

        return conveyToResponse(foodEntity);
   }

   private FoodEntity convertToEntity(FoodRequest request){

    return FoodEntity.builder()
                     .name(request.getName())
                     .description(request.getDescription())
                     .category(request.getCategory())
                     .price(request.getPrice())
                     .build();
   }

   private FoodResponse conveyToResponse(FoodEntity entity){
        
    return FoodResponse.builder()
                        .id(entity.getId())
                        .name(entity.getName())
                        .description(entity.getDescription())
                        .category(entity.getCategory())
                        .price(entity.getPrice())
                        .imageUrl(entity.getImageUrl())
                        .build();               
   }

   @Override
   public List<FoodResponse> readFoods() {
        List<FoodEntity> databaseEntries = foodRepository.findAll();
        return databaseEntries.stream().map(this::conveyToResponse).collect(Collectors.toList());
   }

    @Override
    public FoodResponse readFood(String id) {
        FoodEntity existingFood = foodRepository.findById(id).orElseThrow(()-> new RuntimeException("Food not found for the id:"+id));
        return conveyToResponse(existingFood);
    }

    @Override
    public boolean deleteFile(String fileName) {
        try{
            String uploadDir = System.getProperty("user.dir") + "/uploads/";
            Path filePath = Paths.get(uploadDir,fileName);
            return Files.deleteIfExists(filePath);
        }catch(IOException ex){
            throw new ResponseStatusException(HttpStatus.INTERNAL_SERVER_ERROR,"Failed to delete the file");
        }
    }

    @Override
    public void deleteFood(String id) {
      FoodResponse response = readFood(id);
      String imageUrl=response.getImageUrl();
      String fileName=imageUrl.substring(imageUrl.lastIndexOf("/")+1);
      deleteFile(fileName);

      foodRepository.deleteById(response.getId());
    }


}   
