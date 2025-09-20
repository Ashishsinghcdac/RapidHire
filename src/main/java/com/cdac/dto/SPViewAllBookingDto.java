package com.cdac.dto;

import java.time.LocalDateTime;

import com.cdac.entity.BookingStatus;

import lombok.Data;

@Data
public class SPViewAllBookingDto {

	private Long bookingId;
    private String customerName;
    private String serviceTitle;
    private LocalDateTime bookingDate;
    private BookingStatus status;
}
