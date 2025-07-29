package com.cdac.controller;


import com.cdac.custom_exceptions.ResourceNotFoundException;
import com.cdac.dao.UserDao;
import com.cdac.dto.AddMoneyRequestDto;
import com.cdac.dto.WalletTransactionDto;
import com.cdac.entity.User;
import com.cdac.service.WalletService;
import com.cdac.utils.ServiceResult;

import lombok.RequiredArgsConstructor;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/wallet")
@RequiredArgsConstructor
public class WalletController {

    private final WalletService walletService;
    @PostMapping("/add-money")
    public ResponseEntity<ServiceResult<String>> addMoney(@RequestBody AddMoneyRequestDto dto) {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        ServiceResult<String> result = walletService.addMoneyToWallet(email, dto);
        return ResponseEntity.ok(result);
    }


    @GetMapping("/balance")
    public ResponseEntity<?> getWalletBalance() {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        return ResponseEntity.ok(walletService.getWalletBalance(email));
    }
    
    @GetMapping("/transactions")
    public ResponseEntity<List<WalletTransactionDto>> getWalletTransactions() {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        return ResponseEntity.ok(walletService.getWalletTransactionHistory(email));
    }

    
}
