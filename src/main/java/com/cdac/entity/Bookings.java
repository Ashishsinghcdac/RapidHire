package com.cdac.entity;

import java.math.BigDecimal;
import java.time.LocalDateTime;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import lombok.ToString;

@Entity
@Table(name = "bookings")
@Getter
@Setter
@ToString(callSuper = true)
@NoArgsConstructor
public class Bookings extends BaseEntity {

	@ManyToOne
    @JoinColumn(name = "customer_id", nullable = false) 
    private User user;
	
	@ManyToOne
	@JoinColumn(name = "service_provider_id", nullable = false)
	private ServiceProvider serviceProvider;
	
	@Column(name = "booking_date", nullable = false)
	private LocalDateTime bookingDate;
	
	@Enumerated(EnumType.STRING)
	@Column(name = "status", nullable = false)
	private BookingStatus status;//PENDING, CONFIRMED, COMPLETED, CANCELLED;
	
	@Column(name = "total_price", precision = 10, scale = 2, nullable = false)
	private BigDecimal totalPrice;
}
