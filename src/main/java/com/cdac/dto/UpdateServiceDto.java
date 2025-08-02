package com.cdac.dto;

import java.math.BigDecimal;

import lombok.Data;

@Data
public class UpdateServiceDto {
	private String name;
    private String description;
    private BigDecimal basePrice;
}
