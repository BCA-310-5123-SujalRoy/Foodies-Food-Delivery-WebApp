package com.sujal.foodies.controller;

import com.sujal.foodies.io.AuthenticationRequest;
import com.sujal.foodies.io.AuthenticationResponse;
import com.sujal.foodies.service.AppUserDetailsService;
import com.sujal.foodies.service.RefreshTokenService;
import com.sujal.foodies.Entity.RefreshTokenEntity;
import com.sujal.foodies.util.JwtUtil;
import jakarta.servlet.http.Cookie;
import jakarta.servlet.http.HttpServletResponse;
import lombok.AllArgsConstructor;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;
import org.springframework.http.ResponseEntity;
import org.springframework.http.HttpStatus;

@RestController
@RequestMapping("/api")
@AllArgsConstructor
public class AuthController {

    private final AuthenticationManager authenticationManager;
    private final AppUserDetailsService userDetailsService;
    private final JwtUtil jwtUtil;
    private final org.springframework.security.crypto.password.PasswordEncoder passwordEncoder;
    private final com.sujal.foodies.repository.UserRepository userRepository;
    private final RefreshTokenService refreshTokenService;

    @PostMapping("/login")
    public AuthenticationResponse login(@RequestBody AuthenticationRequest request, HttpServletResponse response){
        authenticationManager.authenticate(new UsernamePasswordAuthenticationToken(request.getEmail(),request.getPassword()));
        final UserDetails userDetails = userDetailsService.loadUserByUsername(request.getEmail());
        final String jwtToken = jwtUtil.generateToken(userDetails);
        
        RefreshTokenEntity refreshToken = refreshTokenService.createRefreshToken(request.getEmail());
        Cookie cookie = new Cookie("refreshToken", refreshToken.getToken());
        cookie.setHttpOnly(true);
        cookie.setSecure(false); // Should be true in production with HTTPS
        cookie.setPath("/");
        cookie.setMaxAge(7 * 24 * 60 * 60); // 7 days
        response.addCookie(cookie);
        
        return new AuthenticationResponse(request.getEmail(), jwtToken);
    }

    @PostMapping("/admin/login")
    public AuthenticationResponse adminLogin(@RequestBody AuthenticationRequest request, HttpServletResponse response){
        authenticationManager.authenticate(new UsernamePasswordAuthenticationToken(request.getEmail(),request.getPassword()));
        final UserDetails userDetails = userDetailsService.loadUserByUsername(request.getEmail());
        
        boolean isAdmin = userDetails.getAuthorities().stream()
                .anyMatch(a -> a.getAuthority().equals("ROLE_ADMIN"));
        
        if (!isAdmin) {
            throw new RuntimeException("Unauthorized: Not an Admin");
        }
        
        final String jwtToken = jwtUtil.generateToken(userDetails);
        
        RefreshTokenEntity refreshToken = refreshTokenService.createRefreshToken(request.getEmail());
        Cookie cookie = new Cookie("adminRefreshToken", refreshToken.getToken());
        cookie.setHttpOnly(true);
        cookie.setSecure(false); // Should be true in production with HTTPS
        cookie.setPath("/");
        cookie.setMaxAge(7 * 24 * 60 * 60); // 7 days
        response.addCookie(cookie);
        
        return new AuthenticationResponse(request.getEmail(), jwtToken);
    }

    @PostMapping("/refresh")
    public ResponseEntity<?> refresh(@CookieValue(name = "refreshToken", required = false) String refreshToken, HttpServletResponse response) {
        if (refreshToken == null || refreshToken.isEmpty()) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Refresh token not found in cookies");
        }
        
        try {
            java.util.Optional<RefreshTokenEntity> tokenOpt = refreshTokenService.findByToken(refreshToken);
            if (tokenOpt.isPresent()) {
                RefreshTokenEntity token = refreshTokenService.verifyExpiration(tokenOpt.get());
                UserDetails userDetails = userDetailsService.loadUserByUsername(token.getUserEmail());
                String newAccessToken = jwtUtil.generateToken(userDetails);
                return ResponseEntity.ok(new AuthenticationResponse(token.getUserEmail(), newAccessToken));
            } else {
                return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Invalid refresh token");
            }
        } catch (RuntimeException e) {
            // Expired token
            clearCookie(response);
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(e.getMessage());
        }
    }

    @PostMapping("/logout")
    public ResponseEntity<?> logout(@CookieValue(name = "refreshToken", required = false) String refreshToken, HttpServletResponse response) {
        if (refreshToken != null && !refreshToken.isEmpty()) {
            refreshTokenService.deleteByToken(refreshToken);
        }
        clearCookie(response);
        return ResponseEntity.ok("Logged out successfully");
    }

    private void clearCookie(HttpServletResponse response) {
        Cookie cookie = new Cookie("refreshToken", null);
        cookie.setHttpOnly(true);
        cookie.setSecure(false);
        cookie.setPath("/");
        cookie.setMaxAge(0);
        response.addCookie(cookie);
    }

    @PostMapping("/admin/refresh")
    public ResponseEntity<?> adminRefresh(@CookieValue(name = "adminRefreshToken", required = false) String refreshToken, HttpServletResponse response) {
        if (refreshToken == null || refreshToken.isEmpty()) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Admin refresh token not found in cookies");
        }
        
        try {
            java.util.Optional<RefreshTokenEntity> tokenOpt = refreshTokenService.findByToken(refreshToken);
            if (tokenOpt.isPresent()) {
                RefreshTokenEntity token = refreshTokenService.verifyExpiration(tokenOpt.get());
                UserDetails userDetails = userDetailsService.loadUserByUsername(token.getUserEmail());
                
                boolean isAdmin = userDetails.getAuthorities().stream()
                        .anyMatch(a -> a.getAuthority().equals("ROLE_ADMIN"));
                
                if (!isAdmin) {
                    clearAdminCookie(response);
                    return ResponseEntity.status(HttpStatus.FORBIDDEN).body("Unauthorized: Not an Admin");
                }
                
                String newAccessToken = jwtUtil.generateToken(userDetails);
                return ResponseEntity.ok(new AuthenticationResponse(token.getUserEmail(), newAccessToken));
            } else {
                return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Invalid refresh token");
            }
        } catch (RuntimeException e) {
            clearAdminCookie(response);
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(e.getMessage());
        }
    }

    @PostMapping("/admin/logout")
    public ResponseEntity<?> adminLogout(@CookieValue(name = "adminRefreshToken", required = false) String refreshToken, HttpServletResponse response) {
        if (refreshToken != null && !refreshToken.isEmpty()) {
            refreshTokenService.deleteByToken(refreshToken);
        }
        clearAdminCookie(response);
        return ResponseEntity.ok("Admin logged out successfully");
    }

    private void clearAdminCookie(HttpServletResponse response) {
        Cookie cookie = new Cookie("adminRefreshToken", null);
        cookie.setHttpOnly(true);
        cookie.setSecure(false);
        cookie.setPath("/");
        cookie.setMaxAge(0);
        response.addCookie(cookie);
    }

    @PutMapping("/admin/credentials")
    public void updateAdminCredentials(@RequestBody AuthenticationRequest request, java.security.Principal principal){
        com.sujal.foodies.Entity.UserEntity admin = userRepository.findByEmail(principal.getName())
                .orElseThrow(() -> new RuntimeException("Admin not found"));
        
        if (!admin.getRole().equals("ROLE_ADMIN")) {
            throw new RuntimeException("Unauthorized");
        }
        
        admin.setEmail(request.getEmail());
        admin.setPassword(passwordEncoder.encode(request.getPassword()));
        userRepository.save(admin);
    }
}
