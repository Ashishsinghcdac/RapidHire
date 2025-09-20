package com.cdac.service;

import java.util.List;

import com.cdac.dto.AddServiceDto;
import com.cdac.dto.UpdateServiceDto;
import com.cdac.entity.Services;

public interface ServiceManagementService {

	String addService(AddServiceDto dto);

	List<Services> getAllServices();

	Services  updateService(Long id, UpdateServiceDto dto);

	String deleteService(Long id);

}
