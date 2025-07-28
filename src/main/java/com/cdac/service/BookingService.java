package com.cdac.service;

import com.cdac.dto.BookingRequestDto;
import com.cdac.dto.BookingResponseDto;
import com.cdac.entity.BookingStatus;
import com.cdac.utils.ServiceResult;

public interface BookingService {


	BookingResponseDto bookService(String email, BookingRequestDto dto);


	//ServiceResult<String> updateBookingStatus(Long bookingId, BookingStatus newStatus, String requesterEmail);


	ServiceResult<String> updateBookingStatus(Long bookingId, BookingStatus status, String email);

}
