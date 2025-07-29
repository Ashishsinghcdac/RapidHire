package com.cdac.dto;

import java.math.BigDecimal;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class WalletTransactionDto {
    private BigDecimal amount;
    private String transactionType; // e.g., TOP_UP, PAYMENT, COMMISSION, REFUND
    //private LocalDateTime timestamp;
    private String description;
    private Long bookingId; // Nullable if not linked to a booking
}
