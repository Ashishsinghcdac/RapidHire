package com.cdac.dto;

import java.math.BigDecimal;
import java.time.LocalDateTime;

import com.cdac.entity.PaymentStatus;

import lombok.Data;

@Data
public class UserViewAllTransactionDto {
	private String serviceName;
	private BigDecimal amount;
	private LocalDateTime bookingDate;
	private PaymentStatus status;
}
