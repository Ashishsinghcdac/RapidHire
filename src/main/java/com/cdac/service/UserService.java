package com.cdac.service;

import com.cdac.dto.LoginRequestDto;
import com.cdac.dto.LoginResponseDto;
import com.cdac.dto.RegisterRequestDto;
import com.cdac.dto.UserDto;



public interface UserService {

	String addUser(UserDto userDto);

	LoginResponseDto login(LoginRequestDto request);

	String register(RegisterRequestDto request);

	String deleteUserById(Long id);

}
