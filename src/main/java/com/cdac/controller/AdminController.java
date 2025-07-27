package com.cdac.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.cdac.entity.Services;
import com.cdac.service.ServiceManagementService;

@RestController
@RequestMapping("/api/admin")      
@PreAuthorize("hasRole('ADMIN')")
public class AdminController {

	@Autowired
	 private ServiceManagementService serviceManagementService;
	
	//--------------------------------Services Management by ADMIN--------------------------------------------------
	@PostMapping("/services")
    public ResponseEntity<String> addService(@RequestBody Services serviceReq) {
        return ResponseEntity.ok(serviceManagementService.addService(serviceReq));
    }

    @GetMapping("/services")
    public ResponseEntity<List<Services>> getAllServices() {
        return ResponseEntity.ok(serviceManagementService.getAllServices());
    }

    @PutMapping("/services/{id}")
    public ResponseEntity<Services> updateService(@PathVariable Long id, @RequestBody Services serviceReq) {
        return ResponseEntity.ok(serviceManagementService.updateService(id, serviceReq));
    }

    @DeleteMapping("/services/{id}")
    public ResponseEntity<String> deleteService(@PathVariable Long id) {
        return ResponseEntity.ok(serviceManagementService.deleteService(id));
    }
   // ----------------------------------------------------------------------------------------------------------------------------
}
