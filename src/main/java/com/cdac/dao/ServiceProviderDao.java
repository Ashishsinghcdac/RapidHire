package com.cdac.dao;

import org.springframework.data.jpa.repository.JpaRepository;

import com.cdac.entity.ServiceProvider;

public interface ServiceProviderDao extends JpaRepository<ServiceProvider, Long> {

}
