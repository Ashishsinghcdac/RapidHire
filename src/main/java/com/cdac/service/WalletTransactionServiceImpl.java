package com.cdac.service;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

import org.springframework.stereotype.Service;

import com.cdac.dao.WalletTransactionDao;
import com.cdac.entity.Bookings;
import com.cdac.entity.Payment;
import com.cdac.entity.TransactionType;
import com.cdac.entity.User;
import com.cdac.entity.WalletTransaction;

import jakarta.transaction.Transactional;
import lombok.AllArgsConstructor;

@Service
@Transactional
@AllArgsConstructor
public class WalletTransactionServiceImpl implements WalletTransactionService {

	private final WalletTransactionDao walletTransactionDao;
	@Override
    public void recordTransaction(User user, BigDecimal amount, TransactionType type, String description, Bookings booking, Payment payment) {
        WalletTransaction transaction = new WalletTransaction();
        transaction.setUser(user);
        transaction.setAmount(amount);
        transaction.setType(type);
        transaction.setDescription(description);
        transaction.setCreationDate(LocalDate.now());;
        transaction.setBooking(booking); // Can be null
        transaction.setPayment(payment);;

        walletTransactionDao.save(transaction);
    }

	

}
