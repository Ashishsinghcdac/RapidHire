package com.cdac.service;

import java.util.List;

import com.cdac.dto.LoginRequestDto;
import com.cdac.dto.LoginResponseDto;
import com.cdac.dto.RegisterRequestDto;
import com.cdac.dto.UserDto;
import com.cdac.dto.UserViewAllBooking;
import com.cdac.dto.UserViewAllTransactionDto;



public interface UserService {

	String addUser(UserDto userDto);

	LoginResponseDto login(LoginRequestDto request);

	String register(RegisterRequestDto request);

	String deleteUserById(Long id);

	List<UserViewAllBooking> getBookingsForLoggedInUser(String email);

}
