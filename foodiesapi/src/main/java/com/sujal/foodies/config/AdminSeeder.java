package com.sujal.foodies.config;

import com.sujal.foodies.Entity.UserEntity;
import com.sujal.foodies.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class AdminSeeder implements CommandLineRunner {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) {
        if (!userRepository.existsByEmail("admin@foodies.com")) {
            UserEntity admin = UserEntity.builder()
                    .name("Admin")
                    .email("admin@foodies.com")
                    .password(passwordEncoder.encode("admin123"))
                    .role("ROLE_ADMIN")
                    .build();
            userRepository.save(admin);
            System.out.println("Default admin user created: admin@foodies.com / admin123");
        }
    }
}
