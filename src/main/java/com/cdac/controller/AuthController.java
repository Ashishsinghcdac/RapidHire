package com.cdac.controller;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;


import com.cdac.dto.LoginRequestDto;
import com.cdac.dto.LoginResponseDto;
import com.cdac.dto.RegisterRequestDto;
import com.cdac.service.UserService;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
@Tag(name = "Authentication", description = "User signup and login APIs")
public class AuthController {
	
	private final UserService userService;
	//===================SignUP API mapping===========================//
	@PostMapping("/register")
	@Operation(summary = "Register User or Servive_Provider")
	public ResponseEntity<?> signup(@RequestBody @Valid RegisterRequestDto request) {
        try {
            userService.register(request);
            return ResponseEntity.ok("User registered successfully");
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(e.getMessage());
        }
    }
	//===================Login API mapping===========================//
	 @PostMapping("/login")
	 @Operation(summary = "Login user,admin,service_provider")
	    public ResponseEntity<LoginResponseDto> login(@RequestBody @Valid LoginRequestDto request) {
	        return ResponseEntity.ok(userService.login(request));
	    }
	
}
