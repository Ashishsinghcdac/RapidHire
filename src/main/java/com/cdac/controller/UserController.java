package com.cdac.controller;

import java.util.List;


import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;


import com.cdac.dto.UserViewAllBooking;

import com.cdac.service.UserService;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/user")
@PreAuthorize("hasRole('USER')")
@RequiredArgsConstructor
public class UserController {

    private final UserService userService;

    @GetMapping("/my-bookings")
	public ResponseEntity<List<UserViewAllBooking>> getMyBookings() {
	    String email = SecurityContextHolder.getContext().getAuthentication().getName();
	    List<UserViewAllBooking> bookings = userService.getBookingsForLoggedInUser(email);
	    return ResponseEntity.ok(bookings);
	}
    
    
}
