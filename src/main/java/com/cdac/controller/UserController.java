package com.cdac.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import com.cdac.dao.BookingDao;
import com.cdac.dao.ServiceDao;
import com.cdac.dao.ServiceProviderDao;
import com.cdac.dao.UserDao;
import com.cdac.dto.SPViewAllBookingDto;
import com.cdac.dto.UserDto;
import com.cdac.dto.UserViewAllBooking;
import com.cdac.service.ServiceManagementService;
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
