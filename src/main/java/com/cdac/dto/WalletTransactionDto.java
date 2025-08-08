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
    private String transactionType;
    private String description;
    private Long bookingId; 
}
