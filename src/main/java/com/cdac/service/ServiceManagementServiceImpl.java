package com.cdac.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.cdac.custom_exceptions.ResourceAlreadyExistsException;
import com.cdac.custom_exceptions.ResourceNotFoundException;
import com.cdac.dao.ServiceDao;
import com.cdac.entity.Services;

import jakarta.transaction.Transactional;

@Service
@Transactional
public class ServiceManagementServiceImpl implements ServiceManagementService {
	
	@Autowired
    private ServiceDao serviceDao;

	@Override
	public String addService(Services service) {
        if (serviceDao.existsByName(service.getName())) {
            throw new ResourceAlreadyExistsException("Service already exists");
        }
        serviceDao.save(service);
        return "Service added successfully";
    }

	@Override
	public List<Services> getAllServices() {
        return serviceDao.findAll();
    }

	@Override
	public Services updateService(Long id, Services updated) {
        Services existing = serviceDao.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Service not found"));
        existing.setName(updated.getName());
        existing.setDescription(updated.getDescription());
        return serviceDao.save(existing);
    }

	@Override
	public String deleteService(Long id) {
        if (!serviceDao.existsById(id)) {
            throw new ResourceNotFoundException("Service not found");
        }
        serviceDao.deleteById(id);
        return "Service deleted";
    }

}
