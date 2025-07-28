package com.cdac.dao;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.cdac.entity.Ratings;

public interface RatingDao extends JpaRepository<Ratings, Long> {

	List<Ratings> findByProvider_Id(Long providerId);

}
