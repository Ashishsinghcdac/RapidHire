package com.cdac.service;

import java.math.BigDecimal;

import com.cdac.entity.Bookings;
import com.cdac.entity.Payment;
import com.cdac.entity.TransactionType;
import com.cdac.entity.User;

public interface WalletTransactionService {
	
	    void recordTransaction(User user, BigDecimal amount, TransactionType type, String description, Bookings booking, Payment payment);
}

