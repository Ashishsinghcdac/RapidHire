package com.cdac.entity;

import java.math.BigDecimal;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Table;
import lombok.Getter;
import lombok.Setter;
import lombok.ToString;

@Entity
@Table(name = "services")
@Getter
@Setter
@ToString(callSuper = true)
public class Services extends BaseEntity {
	@Column(name="name", length = 100, nullable = false)
	private String name;
	@Column(name = "description", columnDefinition = "TEXT", nullable = false)
	private String description;
	@Column(name = "base_price", precision = 10, scale = 2, nullable = false)
	private BigDecimal basePrice;
	
}
