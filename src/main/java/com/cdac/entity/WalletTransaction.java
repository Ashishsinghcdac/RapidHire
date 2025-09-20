package com.cdac.entity;

import java.math.BigDecimal;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity
@Table(name = "wallet_transactions")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class WalletTransaction extends BaseEntity {

	@ManyToOne
    @JoinColumn(name = "user_id", nullable = false)
    private User user;
	
	@Column(nullable = false, precision = 10, scale = 2)
    private BigDecimal amount;
	
	@Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private TransactionType type; // TOP_UP, PAYMENT, REFUND, COMMISSION
	
	@Column(length = 255)
    private String description;
	
	@ManyToOne
    @JoinColumn(name = "booking_id")
    private Bookings booking; // Nullable for top-ups
	
	@ManyToOne
    @JoinColumn(name = "payment_id")
    private Payment payment; // Nullable for refunds/top-ups
}
