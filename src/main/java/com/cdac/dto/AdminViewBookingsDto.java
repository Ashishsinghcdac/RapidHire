package com.cdac.dto;

import java.math.BigDecimal;
import java.time.LocalDateTime;

import com.cdac.entity.BookingStatus;

import lombok.Data;

@Data
public class AdminViewBookingsDto {

	private Long bookingId;
    private String userName;
    private String serviceProviderName;
    private String serviceTitle;
    private LocalDateTime bookingDate;
    private BookingStatus status;
    private BigDecimal totalPrice;
}
