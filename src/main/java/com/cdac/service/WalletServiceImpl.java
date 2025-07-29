package com.cdac.service;

import java.math.BigDecimal;
import java.util.List;
import java.util.stream.Collectors;

import org.springframework.stereotype.Service;

import com.cdac.custom_exceptions.ResourceNotFoundException;
import com.cdac.dao.PaymentDao;
import com.cdac.dao.UserDao;
import com.cdac.dao.WalletTransactionDao;
import com.cdac.dto.AddMoneyRequestDto;
import com.cdac.dto.WalletTransactionDto;
import com.cdac.entity.Payment;
import com.cdac.entity.PaymentStatus;
import com.cdac.entity.TransactionType;
import com.cdac.entity.User;
import com.cdac.entity.WalletTransaction;
import com.cdac.utils.ServiceResult;

import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;

@Service
@Transactional
@RequiredArgsConstructor
public class WalletServiceImpl implements WalletService {

	private final UserDao userDao;
    private final PaymentDao paymentDao;
    private final WalletTransactionDao walletTransactionDao;
    private final WalletTransactionService walletTransactionService;
    
    
	@Override
	public ServiceResult<String> addMoneyToWallet(String email, AddMoneyRequestDto dto){
		
		User user = userDao.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
		
		 user.setWalletAmount(user.getWalletAmount().add(dto.getAmount()));
	        userDao.save(user);
	        
	        Payment payment = new Payment();
	        payment.setBookings(null); // null because it's a wallet top-up
	        payment.setRazorpayPaymentId(dto.getRazorpayPaymentId());
	        payment.setAmount(dto.getAmount());
	        payment.setStatus(PaymentStatus.SUCCESS);
	        
	        paymentDao.save(payment);
	        walletTransactionService.recordTransaction(user, dto.getAmount(), TransactionType.TOP_UP, "Money added to wallet", null, payment);
	        
	        return ServiceResult.success("Wallet updated successfully.");
	}


	@Override
	public BigDecimal getWalletBalance(String email) {
		User user = userDao.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
        return user.getWalletAmount();
	}


	@Override
	public List<WalletTransactionDto> getWalletTransactionHistory(String email) {
	    User user = userDao.findByEmail(email)
	        .orElseThrow(() -> new ResourceNotFoundException("User not found"));

	    List<WalletTransaction> transactions = walletTransactionDao.findByUserOrderByCreationDateDesc(user);

	    return transactions.stream()
	            .map(tx -> {
	                WalletTransactionDto dto = new WalletTransactionDto();
	                dto.setAmount(tx.getAmount());
	                dto.setTransactionType(tx.getType().toString());
	                
	                //dto.setTimestamp(tx.getTimestamp());
	                dto.setDescription(tx.getDescription());
	                dto.setBookingId(tx.getBooking() != null ? tx.getBooking().getId() : null);
	                return dto;
	            })
	            .collect(Collectors.toList());
	}
}
