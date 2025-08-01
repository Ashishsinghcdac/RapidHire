package com.cdac.dao;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.cdac.entity.Bookings;
import com.cdac.entity.ServiceProvider;
import com.cdac.entity.User;


public interface BookingDao extends JpaRepository<Bookings, Long> {

	List<Bookings> findByServiceProviderOrderByBookingDateDesc(ServiceProvider sp);
	
	List<Bookings> findByUserOrderByBookingDateDesc(User user);


}
