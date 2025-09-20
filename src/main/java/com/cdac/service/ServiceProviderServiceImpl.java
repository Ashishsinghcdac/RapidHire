package com.cdac.service;

import java.math.BigDecimal;
import java.util.List;

import org.springframework.stereotype.Service;

import com.cdac.custom_exceptions.ResourceNotFoundException;
import com.cdac.dao.BookingDao;
import com.cdac.dao.PaymentDao;
import com.cdac.dao.ServiceProviderDao;
import com.cdac.dao.UserDao;
import com.cdac.dto.SPViewAllBookingDto;
import com.cdac.entity.Bookings;
import com.cdac.entity.ServiceProvider;
import com.cdac.entity.User;

import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;

@Service
@Transactional
@RequiredArgsConstructor
public class ServiceProviderServiceImpl implements ServiceProviderService {

	private final UserDao userDao;
	private final ServiceProviderDao serviceProviderDao;
	private final BookingDao bookingDao;
	
	@Override
	public List<SPViewAllBookingDto> getBookingsForLoggedInProvider(String email) {
		// Get the user who is logged in
	    User providerUser = userDao.findByEmail(email)
	        .orElseThrow(() -> new ResourceNotFoundException("Service provider not found"));

	    // Get the service provider entity using the user
	    ServiceProvider sp = serviceProviderDao.findByProvider(providerUser)
	        .orElseThrow(() -> new ResourceNotFoundException("Service Provider entity not found"));

	    // Fetch bookings in descending order
	    List<Bookings> bookings = bookingDao.findByServiceProviderOrderByBookingDateDesc(sp);

	    // Map to DTO
	    return bookings.stream().map(booking -> {
	    	SPViewAllBookingDto dto = new SPViewAllBookingDto();
	        dto.setBookingId(booking.getId());
	        dto.setCustomerName(booking.getUser().getName());
	        dto.setServiceTitle(booking.getServiceProvider().getServices().getName());
	        dto.setBookingDate(booking.getBookingDate());
	        dto.setStatus(booking.getStatus());
	        return dto;
	    }).toList();
	}

	@Override
	public BigDecimal getAverageRating(String email) {
		// Step 1: Get user by email
	    User user = userDao.findByEmail(email)
	        .orElseThrow(() -> new ResourceNotFoundException("User not found"));

	    // Step 2: Get service provider linked to this user
	    ServiceProvider serviceProvider = serviceProviderDao.findByProvider(user)
	        .orElseThrow(() -> new ResourceNotFoundException("Service Provider not found"));
	    
        return serviceProvider.getRating();
		
	}

}
