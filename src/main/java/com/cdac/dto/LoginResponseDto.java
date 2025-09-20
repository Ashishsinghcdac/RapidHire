package com.cdac.dto;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class LoginResponseDto {
	    private String token;
	    private String role;
	    private String name;
	    private String email;
	    private Long userId;
}
