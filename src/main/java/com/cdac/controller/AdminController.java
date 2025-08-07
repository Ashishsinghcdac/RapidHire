package com.cdac.controller;

import java.util.List;
import java.util.Optional;

import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.cdac.dao.BookingDao;
import com.cdac.dao.ServiceDao;
import com.cdac.dao.ServiceProviderDao;
import com.cdac.dao.UserDao;
import com.cdac.dto.AddServiceDto;
import com.cdac.dto.AdminViewBookingsDto;
import com.cdac.dto.AdminViewRatingDto;
import com.cdac.dto.AdminViewServicesDto;
import com.cdac.dto.AdminViewUserDto;
import com.cdac.dto.UpdateServiceDto;
import com.cdac.entity.Bookings;
import com.cdac.entity.ServiceProvider;
import com.cdac.entity.Services;
import com.cdac.entity.User;
import com.cdac.entity.UserRole;
import com.cdac.service.ServiceManagementService;
import com.cdac.service.UserService;


import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/admin")      
@PreAuthorize("hasRole('ADMIN')")
@RequiredArgsConstructor
public class AdminController {

    private final BookingDao bookingDao;
	private final ServiceManagementService serviceManagementService;
	private final UserDao userDao;
	private final UserService userService;
	private final ServiceDao serviceDao;
	private final ServiceProviderDao serviceProviderDao;
	
	
	//--------------------------------Services Management by ADMIN--------------------------------------------------
	@PostMapping("/services")
	public ResponseEntity<String> addService(@RequestBody AddServiceDto dto) {
	    return ResponseEntity.ok(serviceManagementService.addService(dto));
	}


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

    @PutMapping("/services/{id}")
    public ResponseEntity<Services> updateService(@PathVariable Long id, @RequestBody UpdateServiceDto dto) {
        return ResponseEntity.ok(serviceManagementService.updateService(id, dto));
    }

    @DeleteMapping("/services/{id}")
    public ResponseEntity<String> deleteService(@PathVariable Long id) {
        return ResponseEntity.ok(serviceManagementService.deleteService(id));
    }
    
    //--------------------------------------Users Management by ADMIN----------------------------------------------------
    
    @GetMapping("/users")
    public ResponseEntity<List<AdminViewUserDto>> getAllUsers(){
    	List<User> user = userDao.findAll();
    	List<AdminViewUserDto> dtos = user.stream().map(users -> {
    		AdminViewUserDto dto = new AdminViewUserDto();
    		dto.setId(users.getId());
    		dto.setName(users.getName());
    		dto.setEmail(users.getEmail());
    		dto.setPhone(users.getPhone());
    		dto.setAddress(users.getAddress());
    		dto.setRole(users.getRole());
    		
    		if (users.getRole().equals(UserRole.SERVICE_PROVIDER)) {
    			serviceProviderDao.findByUserId(users.getId()).ifPresent(sp -> {
    			    dto.setService(sp.getServices().getName());
    			});
            }

            return dto;
    		
    		
    	}).toList();
    	
    	return ResponseEntity.ok(dtos);
    }
    
    
    @DeleteMapping("/users/{id}")
    public ResponseEntity<String> deleteUser(@PathVariable Long id){
    	userService.deleteUserById(id);
    	return ResponseEntity.ok("User deleted Successfully");
    }
    
  //-------------------------------------Bookings Management by ADMIN--------------------------------------------------
    
    @GetMapping("/bookings")
    public ResponseEntity<List<AdminViewBookingsDto>> getAllBookings(){
    	List<Bookings> bookings = bookingDao.findAll();
    	List<AdminViewBookingsDto> dtos = bookings.stream().map(booking ->{
    		AdminViewBookingsDto dto = new AdminViewBookingsDto();
    		dto.setBookingId(booking.getId());
    		dto.setUserName(booking.getUser().getName());
    		dto.setServiceProviderName(booking.getServiceProvider().getProvider().getName());
    		dto.setServiceTitle(booking.getServiceProvider().getServices().getName());
    		dto.setBookingDate(booking.getBookingDate());
    		dto.setStatus(booking.getStatus());
    		dto.setTotalPrice(booking.getTotalPrice());
    		return dto;
    	}).toList();
    	
    	return ResponseEntity.ok(dtos);
    }
    
  //-------------------------------------Service providers and their average ratings-----------------------------------------
    @GetMapping("/ratings")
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


