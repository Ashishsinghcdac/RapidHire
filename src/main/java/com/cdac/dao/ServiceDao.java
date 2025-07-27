package com.cdac.dao;

import org.springframework.data.jpa.repository.JpaRepository;

import com.cdac.entity.Services;

public interface ServiceDao extends JpaRepository<Services, Long> {

	boolean existsByName(String name);

}
