package com.cdac.dto;

import com.cdac.entity.UserRole;

import lombok.Data;

@Data
public class AdminViewUserDto {
	private Long id;
	private String name;
    private String email;
    private String phone;
    private String address;
    private String service;
    private UserRole role;
}
