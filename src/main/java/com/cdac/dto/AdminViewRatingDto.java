package com.cdac.dto;

import java.math.BigDecimal;

import lombok.Data;

@Data
public class AdminViewRatingDto {
	private Long Id;
	private String serviceProviderName;
	private String serviceName;
	private BigDecimal Rating;
	private BigDecimal price;
}
