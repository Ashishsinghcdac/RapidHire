package com.cdac.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.cdac.config.JwtUtil;
import com.cdac.dto.RatingRequestDto;
import com.cdac.service.RatingsService;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/rating")
@RequiredArgsConstructor
public class RatingController {
	
	private final JwtUtil jwtUtil;
	private final RatingsService ratingsService;

	@PostMapping("/submit-rating")
	public ResponseEntity<?> submitRating(@RequestBody RatingRequestDto dto,
	                                      @RequestHeader("Authorization") String token) {
	    String email = jwtUtil.extractUsername(token.substring(7));
	    return ResponseEntity.ok(ratingsService.submitRating(dto, email));
	}
}
