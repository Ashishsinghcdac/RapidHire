package com.cdac.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.cdac.dto.UserDto;
import com.cdac.service.UserService;

@RestController
@RequestMapping("/api/users")
public class UserController {

    @Autowired
    private UserService userService;

    @PostMapping("/add_user")
    public ResponseEntity<?> addUser(@RequestBody UserDto userDto) {
        try {
            return ResponseEntity.status(HttpStatus.CREATED)
                                 .body(userService.addUser(userDto));
        } catch (RuntimeException e) {
            System.out.println("Something went wrong: " + e.getMessage()); 
            return ResponseEntity.status(HttpStatus.CONFLICT)
                                 .body("Error: " + e.getMessage());
        }
    }

    @GetMapping("/test")
    public String test() {
        return "UserController is working!";
    }
}
