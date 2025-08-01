package com.cdac.dao;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.cdac.entity.ServiceProvider;
import com.cdac.entity.User;

public interface ServiceProviderDao extends JpaRepository<ServiceProvider, Long> {

	Optional<ServiceProvider> findByProvider(User provider);


}
