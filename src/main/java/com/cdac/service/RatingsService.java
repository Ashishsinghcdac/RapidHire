package com.cdac.service;

import com.cdac.dto.RatingRequestDto;
import com.cdac.utils.ServiceResult;

public interface RatingsService {

	ServiceResult<String> submitRating(RatingRequestDto dto, String customerEmail);
}
