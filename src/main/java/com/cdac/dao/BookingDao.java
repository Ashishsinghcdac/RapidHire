package com.cdac.dao;

import org.springframework.data.jpa.repository.JpaRepository;

import com.cdac.entity.Bookings;


public interface BookingDao extends JpaRepository<Bookings, Long> {

}
