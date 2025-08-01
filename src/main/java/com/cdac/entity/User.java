package com.cdac.entity;

import java.math.BigDecimal;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.Lob;
import jakarta.persistence.Table;
import lombok.Getter;
import lombok.Setter;
import lombok.ToString;

@Entity
@Table(name = "users")
@Getter
@Setter
@ToString(callSuper = true)
public class User extends BaseEntity{
	@Column(name="name", length = 255, nullable = false)
	private String name;
	@Column(name = "email", length = 255, unique = true, nullable = false)
	private String email;
	@Column(nullable = false, length = 255)
	private String password;
	@Column(name="phone_no",length = 20, nullable = false)
	private String phone;
	@Lob // Indicates a large object, suitable for TEXT or BLOB types
	@Column(name = "address", columnDefinition = "TEXT", nullable = false)
	private String address;
	@Column(name = "google_id", length = 255, unique = true, nullable = true)
	private String googleId;
	@Enumerated(EnumType.STRING)
	@Column(name = "role", nullable = false)
	private UserRole role;
	@Column(name = "wallet_amount", precision = 10, scale = 2)
	private BigDecimal walletAmount = BigDecimal.ZERO;
	
}
