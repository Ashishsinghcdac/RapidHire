package com.cdac.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.cdac.custom_exceptions.ResourceAlreadyExistsException;
import com.cdac.custom_exceptions.ResourceNotFoundException;
import com.cdac.dao.ServiceDao;
import com.cdac.dto.AddServiceDto;
import com.cdac.dto.AdminViewServicesDto;
import com.cdac.dto.UpdateServiceDto;
import com.cdac.entity.Services;

import jakarta.transaction.Transactional;

@Service
@Transactional
public class ServiceManagementServiceImpl implements ServiceManagementService {
	
	@Autowired
    private ServiceDao serviceDao;

	@Override
	public String addService(AddServiceDto dto) {
        if (serviceDao.existsByName(dto.getName())) {
            throw new ResourceAlreadyExistsException("Service already exists");
        }
        
        Services service = new Services();
        service.setName(dto.getName());
        service.setDescription(dto.getDescription());
        service.setBasePrice(dto.getBasePrice());
        
        serviceDao.save(service);
        return "Service added successfully";
    }

	@Override
	public List<Services> getAllServices() {
        return serviceDao.findAll();
    }

	@Override
	public Services updateService(Long id, UpdateServiceDto dto) {
        Services existing = serviceDao.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Service not found"));
        
        if (dto.getName() != null)
            existing.setName(dto.getName());

        if (dto.getDescription() != null)
            existing.setDescription(dto.getDescription());

        if (dto.getBasePrice() != null)
            existing.setBasePrice(dto.getBasePrice());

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
