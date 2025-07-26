package com.cdac.dto;

import com.cdac.entity.UserRole;

import lombok.Data;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
@Data
public class UserDto {

	private String name;
    private String email;
    private String password;
    private String phone;
    private String address;
    private String googleId; // optional
    private UserRole role;
}
