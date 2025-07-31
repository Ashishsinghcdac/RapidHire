package com.cdac.service;

import java.util.List;

import com.cdac.dto.SPViewAllBookingDto;

public interface ServiceProviderService {

	List<SPViewAllBookingDto> getBookingsForLoggedInProvider(String email);

}
