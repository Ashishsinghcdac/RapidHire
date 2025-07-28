package com.cdac.service;

import java.time.LocalDateTime;

import org.springframework.stereotype.Service;

import com.cdac.custom_exceptions.ResourceNotFoundException;
import com.cdac.dao.BookingDao;
import com.cdac.dao.ServiceProviderDao;
import com.cdac.dao.UserDao;
import com.cdac.dto.BookingRequestDto;
import com.cdac.dto.BookingResponseDto;
import com.cdac.entity.BookingStatus;
import com.cdac.entity.Bookings;
import com.cdac.entity.ServiceProvider;
import com.cdac.entity.User;
import com.cdac.entity.UserRole;
import com.cdac.utils.ServiceResult;

import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;

@Service
@Transactional
@RequiredArgsConstructor
public class BookingServiceImpl implements BookingService {
	private final UserDao userDao;
	private final ServiceProviderDao serviceProviderDao;
	private final BookingDao bookingDao;

	@Override
	public BookingResponseDto bookService(String email, BookingRequestDto dto) {
		User customer = userDao.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Customer not found"));

        ServiceProvider sp = serviceProviderDao.findById(dto.getServiceProviderId())
                .orElseThrow(() -> new RuntimeException("Service Provider not found"));

        Bookings booking = new Bookings();
        booking.setUser(customer);
        booking.setServiceProvider(sp);
        booking.setBookingDate(LocalDateTime.now());
        booking.setStatus(BookingStatus.PENDING);
        booking.setTotalPrice(sp.getPrice());

        Bookings saved = bookingDao.save(booking);

        // map to DTO
        BookingResponseDto res = new BookingResponseDto();
        res.setBookingId(saved.getId());
        res.setServiceName(sp.getServices().getName());
        res.setProviderName(sp.getProvider().getName());
        res.setBookingDate(saved.getBookingDate());
        res.setStatus(saved.getStatus());
        res.setTotalPrice(saved.getTotalPrice());

        return res;
    }

	@Override
	public ServiceResult<String> updateBookingStatus(Long bookingId, BookingStatus newStatus, String requesterEmail) {
	    Bookings booking = bookingDao.findById(bookingId)
	        .orElseThrow(() -> new ResourceNotFoundException("Booking not found"));

	    User requester = userDao.findByEmail(requesterEmail)
	        .orElseThrow(() -> new ResourceNotFoundException("User not found"));

	    UserRole role = requester.getRole();

	    // Role-based status change rules
	    switch (newStatus) {
	        case CONFIRMED:
	        case COMPLETED:
	            // Only service provider who owns the booking can confirm or complete
	            if (!role.equals(UserRole.SERVICE_PROVIDER) ||
	                !booking.getServiceProvider().getProvider().getId().equals(requester.getId())) {
	                return ServiceResult.failure("Only the assigned service provider can change status to " + newStatus);
	            }
	            break;

	        case CANCELLED:
	            // Only customer can cancel their own booking
	            if (!role.equals(UserRole.USER) ||
	                !booking.getUser().getId().equals(requester.getId())) {
	                return ServiceResult.failure("Only the customer can cancel this booking.");
	            }
	            break;

	        default:
	            // Admin override (optional)
	            if (!role.equals(UserRole.ADMIN)) {
	                return ServiceResult.failure("Only ADMIN can set status to " + newStatus);
	            }
	            break;
	    }

	    booking.setStatus(newStatus);
	    booking.setUpdatedOn(LocalDateTime.now());
	    bookingDao.save(booking);

	    return ServiceResult.success("Booking status updated to " + newStatus);
	}


}


