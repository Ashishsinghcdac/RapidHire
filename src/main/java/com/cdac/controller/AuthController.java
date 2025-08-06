package com.cdac.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.cdac.dao.ServiceDao;
import com.cdac.dao.ServiceProviderDao;
import com.cdac.dto.AdminViewRatingDto;
import com.cdac.dto.AdminViewServicesDto;
import com.cdac.dto.LoginRequestDto;
import com.cdac.dto.LoginResponseDto;
import com.cdac.dto.RegisterRequestDto;
import com.cdac.entity.ServiceProvider;
import com.cdac.entity.Services;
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
	private final ServiceDao serviceDao;
	private final ServiceProviderDao serviceProviderDao;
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
	 
	//===================Services API mapping===========================//
	 @GetMapping("/services")
	    public ResponseEntity<List<AdminViewServicesDto>> getAllServices() {
	        List<Services> services = serviceDao.findAll();
	        List<AdminViewServicesDto> dtos = services.stream().map(service -> {
	        	AdminViewServicesDto dto = new AdminViewServicesDto();
	        	dto.setId(service.getId());
	        	dto.setName(service.getName());
	        	dto.setDescription(service.getDescription());
	        	dto.setBasePrice(service.getBasePrice());
	        	return dto;
	        }).toList();
	        return ResponseEntity.ok(dtos);
	    }
	 
	//===================Service Provider and Rating API mapping====================//
	 @GetMapping("/sp-ratings")
	    public ResponseEntity<List<AdminViewRatingDto>> getServiceProvidersAndRatings(){
	    	List<ServiceProvider> serviceProvider = serviceProviderDao.findAll();
	    	List<AdminViewRatingDto> dtos = serviceProvider.stream().map(serviceProviders ->{
	    		AdminViewRatingDto dto = new AdminViewRatingDto();
	    		dto.setId(serviceProviders.getId());
	    		dto.setServiceProviderName(serviceProviders.getProvider().getName());
	    		dto.setServiceName(serviceProviders.getServices().getName());
	    		dto.setRating(serviceProviders.getRating());
	    		dto.setPrice(serviceProviders.getPrice());
	    		return dto;
	    	}).toList();
	    	return ResponseEntity.ok(dtos);
	    }
	
}
