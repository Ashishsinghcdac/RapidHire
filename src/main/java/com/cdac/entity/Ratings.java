package com.cdac.entity;

import java.math.BigDecimal;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import lombok.ToString;
@Entity
@Table(name = "ratings")
@Setter
@Getter
@ToString(callSuper = true)
@NoArgsConstructor
public class Ratings extends BaseEntity{
	@ManyToOne
    @JoinColumn(name = "booking_id", nullable = false)
    private Bookings bookings;

    @ManyToOne
    @JoinColumn(name = "provider_id", nullable = false)
    private User provider;

    @Column(name = "rating", precision = 3, scale = 2, nullable = false)
    private BigDecimal rating;

    @Column(name = "review", columnDefinition = "TEXT")
    private String review;

   
}
