package com.cdac.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.cdac.config.JwtUtil;
import com.cdac.dto.BookingRequestDto;
import com.cdac.dto.BookingResponseDto;
import com.cdac.dto.BookingStatusUpdateDto;
import com.cdac.service.BookingService;

import jakarta.servlet.http.HttpServletRequest;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/booking")
@RequiredArgsConstructor
public class BookingController {

	private final BookingService bookingService;
	private final JwtUtil jwtUtil;

	 @PostMapping
	    public ResponseEntity<BookingResponseDto> bookService(@RequestBody BookingRequestDto dto) {
	        // extract email from security context
	        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
	        String email = authentication.getName(); // JWT stores email as user name

	        BookingResponseDto response = bookingService.bookService(email, dto);
	        return ResponseEntity.ok(response);
	    }
	 
	 @PutMapping("/update-status")
	 public ResponseEntity<?> updateBookingStatus(@RequestBody BookingStatusUpdateDto dto, HttpServletRequest request) {
	     String email = jwtUtil.extractUsernameFromRequest(request);
	     return ResponseEntity.ok(bookingService.updateBookingStatus(dto.getBookingId(), dto.getStatus(), email));
	 }


}
