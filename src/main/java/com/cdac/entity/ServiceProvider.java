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
@Table(name = "service_provider")
@Setter
@Getter
@ToString(callSuper = true)
@NoArgsConstructor
public class ServiceProvider extends BaseEntity {

    @ManyToOne
    @JoinColumn(name = "provider_id", nullable = false) 
    private ServiceProvider serviceProvider;

    @ManyToOne
    @JoinColumn(name = "service_id", nullable = false) 
    private Services services; 

    @Column(name = "rating", precision = 3, scale = 2)
    private BigDecimal rating = BigDecimal.ZERO;
    
    @Column(name = "price", precision = 10, scale = 2, nullable = false)
    private BigDecimal price;
    @Column(name = "availability", columnDefinition = "BOOLEAN DEFAULT TRUE", nullable = false)
    private boolean availability = true; 

    
}
