package com.cdac.service;

import java.math.BigDecimal;
import java.util.List;

import com.cdac.dto.SPViewAllBookingDto;

public interface ServiceProviderService {

	List<SPViewAllBookingDto> getBookingsForLoggedInProvider(String email);

	BigDecimal getAverageRating(String email);

}
