package com.cdac.dao;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.cdac.entity.User;
import com.cdac.entity.WalletTransaction;

public interface WalletTransactionDao extends JpaRepository<WalletTransaction, Long> {
	
	List<WalletTransaction> findByUserOrderByCreationDateDesc(User user);

}
