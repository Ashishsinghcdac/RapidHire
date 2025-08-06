package com.cdac.dao;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.cdac.entity.ServiceProvider;
import com.cdac.entity.User;

public interface ServiceProviderDao extends JpaRepository<ServiceProvider, Long> {

	Optional<ServiceProvider> findByProvider(User provider);

	@Query("SELECT sp FROM ServiceProvider sp WHERE sp.provider.id = :userId")
	Optional<ServiceProvider> findByUserId(@Param("userId") Long userId);



}
