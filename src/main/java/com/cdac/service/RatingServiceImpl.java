package com.cdac.service;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.List;

import org.springframework.stereotype.Service;

import com.cdac.custom_exceptions.ResourceNotFoundException;
import com.cdac.dao.BookingDao;
import com.cdac.dao.RatingDao;
import com.cdac.dao.ServiceProviderDao;
import com.cdac.dto.RatingRequestDto;
import com.cdac.entity.BookingStatus;
import com.cdac.entity.Bookings;
import com.cdac.entity.Ratings;
import com.cdac.utils.ServiceResult;

import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;

@Service
@Transactional
@RequiredArgsConstructor
public class RatingServiceImpl implements RatingsService {
	
	private final BookingDao bookingDao;
	private final RatingDao ratingDao;
	private final ServiceProviderDao serviceProviderDao;

	@Override
	public ServiceResult<String> submitRating(RatingRequestDto dto, String customerEmail) {
	    // Step 1: Validate booking existence
	    Bookings booking = bookingDao.findById(dto.getBookingId())
	        .orElseThrow(() -> new ResourceNotFoundException("Booking not found"));

	    // Step 2: Allow rating only for completed bookings
	    if (booking.getStatus() != BookingStatus.COMPLETED) {
	        return ServiceResult.failure("Rating can only be submitted for COMPLETED bookings.");
	    }

	    // Step 3: Validate that the customer owns this booking
	    if (!booking.getUser().getEmail().equals(customerEmail)) {
	        return ServiceResult.failure("Unauthorized to rate this booking.");
	    }

	    // Step 4: Save the new rating
	    Ratings rating = new Ratings();
	    rating.setBookings(booking);
	    rating.setProvider(booking.getServiceProvider().getProvider());
	    rating.setRating(dto.getRating());
	    rating.setReview(dto.getReview());
	    ratingDao.save(rating);

	    // Step 5: Fetch all ratings of the provider
	    Long providerId = booking.getServiceProvider().getProvider().getId();
	    List<Ratings> allRatings = ratingDao.findByProvider_Id(providerId);

	    // Step 6: Calculate average rating
	    BigDecimal avgRating = allRatings.stream()
	        .map(Ratings::getRating)
	        .reduce(BigDecimal.ZERO, BigDecimal::add)
	        .divide(new BigDecimal(allRatings.size()), 2, RoundingMode.HALF_UP);

	    // Step 7: Update average rating in ServiceProvider
	    booking.getServiceProvider().setRating(avgRating);

	    // Step 8: Apply dynamic pricing logic based on basePrice
	    BigDecimal basePrice = booking.getServiceProvider().getServices().getBasePrice();
	    BigDecimal newPrice;

	    if (avgRating.compareTo(new BigDecimal("4.5")) >= 0) {
	        // Rating >= 4.5 → Increase by 20%
	        newPrice = basePrice.multiply(new BigDecimal("1.2"));
	    } else if (avgRating.compareTo(new BigDecimal("4.0")) >= 0) {
	        // 4.0 ≤ Rating < 4.5 → No change
	        newPrice = basePrice;
	    } else if (avgRating.compareTo(new BigDecimal("3.5")) >= 0) {
	        // 3.5 ≤ Rating < 4.0 → Decrease 10%
	        newPrice = basePrice.multiply(new BigDecimal("0.9"));
	    } else if (avgRating.compareTo(new BigDecimal("3.0")) >= 0) {
	        // 3.0 ≤ Rating < 3.5 → Decrease 20%
	        newPrice = basePrice.multiply(new BigDecimal("0.8"));
	    } else {
	        // Optional: Handle ratings < 3.0, keep it at -20%
	        newPrice = basePrice.multiply(new BigDecimal("0.7"));
	    }

	    // Step 9: Update provider price
	    booking.getServiceProvider().setPrice(newPrice);
	    serviceProviderDao.save(booking.getServiceProvider());

	    return ServiceResult.success("Rating submitted. Provider's average rating and price updated.");
	}


}
