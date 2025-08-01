package com.cdac.dto;

import java.math.BigDecimal;

import lombok.Data;

@Data
public class AdminViewRatingDto {

	private String serviceProviderName;
	private String serviceName;
	private BigDecimal Rating;
}
