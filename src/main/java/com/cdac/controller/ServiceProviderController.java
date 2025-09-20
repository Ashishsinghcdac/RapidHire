package com.cdac.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.cdac.dto.SPViewAllBookingDto;
import com.cdac.service.ServiceProviderService;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/sp")      
@PreAuthorize("hasRole('SERVICE_PROVIDER')")
@RequiredArgsConstructor
public class ServiceProviderController {
	
	private final ServiceProviderService serviceProviderService;

	@GetMapping("/my-bookings")
	public ResponseEntity<List<SPViewAllBookingDto>> getMyBookings() {
	    String email = SecurityContextHolder.getContext().getAuthentication().getName();
	    List<SPViewAllBookingDto> bookings = serviceProviderService.getBookingsForLoggedInProvider(email);
	    return ResponseEntity.ok(bookings);
	}
	
	@GetMapping("/my-rating")
	public ResponseEntity<?> getAverageRating(){
		String email = SecurityContextHolder.getContext().getAuthentication().getName();
		return ResponseEntity.ok(serviceProviderService.getAverageRating(email));
	}

}
