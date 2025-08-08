package com.cdac.service;


import java.math.BigDecimal;
import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.cdac.config.JwtUtil;
import com.cdac.custom_exceptions.ResourceAlreadyExistsException;
import com.cdac.custom_exceptions.ResourceNotFoundException;
import com.cdac.dao.BookingDao;
import com.cdac.dao.PaymentDao;
import com.cdac.dao.RatingDao;
import com.cdac.dao.ServiceDao;
import com.cdac.dao.ServiceProviderDao;
import com.cdac.dao.UserDao;
import com.cdac.dto.LoginRequestDto;
import com.cdac.dto.LoginResponseDto;
import com.cdac.dto.RegisterRequestDto;
import com.cdac.dto.ServiceSelectionDto;
import com.cdac.dto.UserDto;
import com.cdac.dto.UserViewAllBooking;
import com.cdac.dto.UserViewAllTransactionDto;
import com.cdac.entity.Bookings;
import com.cdac.entity.Payment;
import com.cdac.entity.Ratings;
import com.cdac.entity.ServiceProvider;
import com.cdac.entity.Services;
import com.cdac.entity.User;
import com.cdac.entity.UserRole;
import com.cdac.utils.ServiceResult;

import jakarta.transaction.Transactional;



@Service
@Transactional
public class UserServiceImpl implements UserService {
	
	private final PasswordEncoder passwordEncoder;
	@Autowired
	private UserDao userDao;
	@Autowired
	private AuthenticationManager authenticationManager;
	@Autowired
	private JwtUtil jwtUtil;
	@Autowired
	private UserDetailsService userDetailsService;
	@Autowired
	private ServiceDao serviceDao;
	@Autowired
	private ServiceProviderDao serviceProviderDao;
	@Autowired
	private BookingDao bookingDao;
	@Autowired
	private RatingDao ratingDao;
	@Autowired
	private EmailService emailService;
	
	
	UserServiceImpl(PasswordEncoder passwordEncoder) {
        this.passwordEncoder = passwordEncoder;
    }
	
	
	
	@Override
    public String addUser(UserDto userDto) {
        if (userDao.existsByEmail(userDto.getEmail())) {
            throw new ResourceAlreadyExistsException("Email already exists");
        }

        User user = new User();
        user.setName(userDto.getName());
        user.setEmail(userDto.getEmail());
        user.setPassword(passwordEncoder.encode(userDto.getPassword()));
        user.setPhone(userDto.getPhone());  // maps to phone_no in DB
        user.setAddress(userDto.getAddress());
        user.setGoogleId(userDto.getGoogleId());
        user.setRole(userDto.getRole());

        userDao.save(user);
        return "User added successfully with ID: " + user.getId();
    }



	@Override
	public LoginResponseDto login(LoginRequestDto request) {
		// 1. Authenticate user credentials
				authenticationManager.authenticate
				(new UsernamePasswordAuthenticationToken(request.getEmail(), request.getPassword()));
				
				// 2. Load user from database
				 User user = userDao.findByEmail(request.getEmail())
					        .orElseThrow(() -> new ResourceNotFoundException("User not found"));
				
				// 3. Load user details for Spring Security (required for JWT)
				UserDetails userDetails = userDetailsService.loadUserByUsername(request.getEmail());
				
				// 4. Generate JWT token
				String token = jwtUtil.generateToken(userDetails);
				
				// 5. Return LoginResponse DTO
				return new LoginResponseDto(
				        token,
				        user.getRole().name(),
				        user.getName(),
				        user.getEmail(),
				        user.getId()
				    );
	}



	@Override
	@Transactional
	public String register(RegisterRequestDto request) {
	    if (userDao.existsByEmail(request.getEmail())) {
	        throw new ResourceNotFoundException("Email already exists...");
	    }
	    
	    if (request.getRole() == UserRole.ADMIN) {
	        throw new IllegalArgumentException("Registration as ADMIN is not allowed.");
	    }

	    // 1. Create and save user
	    User user = new User();
	    user.setName(request.getName());
	    user.setEmail(request.getEmail());
	    user.setPassword(passwordEncoder.encode(request.getPassword()));
	    user.setPhone(request.getPhone());
	    user.setAddress(request.getAddress());
	    user.setGoogleId(request.getGoogleId());
	    user.setRole(request.getRole()); // Either USER or SERVICE_PROVIDER
	    userDao.save(user);

	    // 2. If SERVICE_PROVIDER, add services
	    if (user.getRole() == UserRole.SERVICE_PROVIDER && request.getServices() != null) {
	        for (ServiceSelectionDto serviceDto : request.getServices()) {
	            Services service = serviceDao.findById(serviceDto.getServiceId())
	                    .orElseThrow(() -> new ResourceNotFoundException("Service ID not found: " + serviceDto.getServiceId()));

	            ServiceProvider sp = new ServiceProvider();
	            sp.setProvider(user);  // FK to users
	            sp.setServices(service); // FK to services
	            sp.setPrice(service.getBasePrice());
	            sp.setRating(BigDecimal.valueOf(0.0)); // default
	            sp.setAvailability(true); // default available
	            serviceProviderDao.save(sp);
	        }
	    }
	    
	    emailService.sendSimpleMail(
	    	    user.getEmail(),
	    	    "Welcome to RapidHire!",
	    	    "Hello " + user.getName() + ",\n\nYour registration was successful.\n\nThank you!"
	    	);


	    return "User registered successfully as " + user.getRole().name();
	}



	@Override
	
	public String deleteUserById(Long id) {
		if (!userDao.existsById(id)){
			throw new ResourceNotFoundException("User not found");
		}
		userDao.deleteById(id);
		return "User Deleted";
		}



	@Override
	public List<UserViewAllBooking> getBookingsForLoggedInUser(String email) {
		// Get the user who is logged in
	    User user = userDao.findByEmail(email)
	        .orElseThrow(() -> new ResourceNotFoundException("User not found"));


	    // Fetch bookings in descending order
	    List<Bookings> bookings = bookingDao.findByUserOrderByBookingDateDesc(user);

	    // Map to DTO
	    return bookings.stream().map(booking -> {
	    	UserViewAllBooking dto = new UserViewAllBooking();
	        dto.setBookingId(booking.getId());
	        dto.setServiceProviderName(booking.getServiceProvider().getProvider().getName());
	        dto.setServiceName(booking.getServiceProvider().getServices().getName());
	        dto.setBookingDate(booking.getBookingDate());
	        dto.setStatus(booking.getStatus());
	        
	        Optional<Ratings> rating = ratingDao.findByBookings(booking);
	        rating.ifPresent(r -> dto.setRating(r.getRating()));
	        return dto;
	    }).toList();
	}

}
