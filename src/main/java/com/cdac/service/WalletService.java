package com.cdac.service;

import java.math.BigDecimal;
import java.util.List;

import com.cdac.dto.AddMoneyRequestDto;
import com.cdac.dto.WalletTransactionDto;
import com.cdac.utils.ServiceResult;

public interface WalletService {


	BigDecimal getWalletBalance(String email);

	ServiceResult<String> addMoneyToWallet(String email, AddMoneyRequestDto dto);

	List<WalletTransactionDto> getWalletTransactionHistory(String email);

}
