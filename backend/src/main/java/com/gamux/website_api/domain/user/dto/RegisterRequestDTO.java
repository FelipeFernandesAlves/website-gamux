package com.gamux.website_api.domain.user.dto;

import org.springframework.web.multipart.MultipartFile;

import jakarta.annotation.Nullable;

public record RegisterRequestDTO(String username, String password, String name, String email, @Nullable MultipartFile avatar) {
    
}
