package com.cdac.dto;

import java.util.List;

import com.cdac.entity.UserRole;

import lombok.Data;

@Data
public class RegisterRequestDto {
    private String name;
    private String email;
    private String password;
    private String phone;
    private String address;
    private String googleId;
    private UserRole role; // "USER" or "SERVICE_PROVIDER" or "ADMIN"

    private List<ServiceSelectionDto> services; // only for service providers
}