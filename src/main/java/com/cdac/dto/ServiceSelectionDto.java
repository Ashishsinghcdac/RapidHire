package com.cdac.dto;

import java.math.BigDecimal;
import lombok.Data;

@Data
public class ServiceSelectionDto {
    private Long serviceId;
    private BigDecimal price;
}
