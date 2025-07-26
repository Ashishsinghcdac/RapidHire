package com.cdac.service;


import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.cdac.dao.UserDao;
import com.cdac.dto.UserDto;
import com.cdac.entity.User;

import jakarta.transaction.Transactional;



@Service
@Transactional
public class UserServiceImpl implements UserService {
	@Autowired
	private UserDao userDao;
	@Override
    public String addUser(UserDto userDto) {
        if (userDao.existsByEmail(userDto.getEmail())) {
            throw new RuntimeException("Email already exists");
        }

        User user = new User();
        user.setName(userDto.getName());
        user.setEmail(userDto.getEmail());
        user.setPassword(userDto.getPassword());
        user.setPhone(userDto.getPhone());  // maps to phone_no in DB
        user.setAddress(userDto.getAddress());
        user.setGoogleId(userDto.getGoogleId());
        user.setRole(userDto.getRole());

        userDao.save(user);
        return "User added successfully with ID: " + user.getId();
    }

}
