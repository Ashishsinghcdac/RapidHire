package com.cdac.dto;

import java.math.BigDecimal;
import java.time.LocalDateTime;

import com.cdac.entity.BookingStatus;

import lombok.Data;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
@Data
public class BookingResponseDto {

	private Long bookingId;
    private String serviceName;
    private String providerName;
    private LocalDateTime bookingDate;
    private BookingStatus status;
    private BigDecimal totalPrice;
}
