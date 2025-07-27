package com.cdac.service;

import java.util.List;

import com.cdac.entity.Services;

public interface ServiceManagementService {

	String addService(Services serviceReq);

	List<Services> getAllServices();

	Services  updateService(Long id, Services serviceReq);

	String deleteService(Long id);

}
