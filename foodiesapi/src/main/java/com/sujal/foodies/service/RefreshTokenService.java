package com.sujal.foodies.service;

import com.sujal.foodies.Entity.RefreshTokenEntity;
import com.sujal.foodies.repository.RefreshTokenRepository;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.util.Optional;
import java.util.UUID;

@Service
@AllArgsConstructor
public class RefreshTokenService {
    
    private final RefreshTokenRepository refreshTokenRepository;
    
    public RefreshTokenEntity createRefreshToken(String email) {
        // Delete any existing token for this user to only allow one active session
        refreshTokenRepository.deleteByUserEmail(email);
        
        RefreshTokenEntity refreshToken = RefreshTokenEntity.builder()
                .userEmail(email)
                .token(UUID.randomUUID().toString())
                .expiryDate(Instant.now().plusMillis(7 * 24 * 60 * 60 * 1000L)) // 7 days
                .build();
                
        return refreshTokenRepository.save(refreshToken);
    }
    
    public Optional<RefreshTokenEntity> findByToken(String token) {
        return refreshTokenRepository.findByToken(token);
    }
    
    public RefreshTokenEntity verifyExpiration(RefreshTokenEntity token) {
        if (token.getExpiryDate().compareTo(Instant.now()) < 0) {
            refreshTokenRepository.delete(token);
            throw new RuntimeException("Refresh token is expired. Please make a new login..!");
        }
        return token;
    }

    public void deleteByToken(String token) {
        refreshTokenRepository.deleteByToken(token);
    }
}
