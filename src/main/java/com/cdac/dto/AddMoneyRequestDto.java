package com.cdac.dto;

import java.math.BigDecimal;

import lombok.Data;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
@Data
public class AddMoneyRequestDto {

    private String razorpayPaymentId;     // Razorpay transaction ID
    private BigDecimal amount;            // Amount to add
}
