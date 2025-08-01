package com.cdac.dto;

import java.time.LocalDateTime;

import com.cdac.entity.BookingStatus;

import lombok.Data;

@Data
public class UserViewAllBooking {
	private Long bookingId;
	private String serviceName;
	private String serviceProviderName;
	private LocalDateTime bookingDate;
	private BookingStatus status;
}
