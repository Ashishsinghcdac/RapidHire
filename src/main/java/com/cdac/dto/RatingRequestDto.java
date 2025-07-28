package com.cdac.dto;

import java.math.BigDecimal;

import lombok.Data;

@Data
public class RatingRequestDto {

	    private Long bookingId;
	    private BigDecimal rating;
	    private String review;
}
