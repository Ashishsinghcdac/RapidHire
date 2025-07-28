package com.cdac.dto;

import com.cdac.entity.BookingStatus;

import lombok.Data;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
@Data
public class BookingStatusUpdateDto {
	private Long bookingId;
    private BookingStatus status;
}
