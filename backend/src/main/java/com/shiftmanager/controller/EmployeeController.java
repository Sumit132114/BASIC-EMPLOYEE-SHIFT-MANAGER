package com.shiftmanager.controller;

import com.shiftmanager.dto.NotificationDto;
import com.shiftmanager.dto.ShiftDto;
import com.shiftmanager.dto.UserDto;
import com.shiftmanager.entity.User;
import com.shiftmanager.repository.UserRepository;
import com.shiftmanager.service.EmployeeService;
import com.shiftmanager.service.NotificationService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/employees")
@RequiredArgsConstructor
public class EmployeeController {

    private final EmployeeService employeeService;
    private final NotificationService notificationService;
    private final UserRepository userRepository;

    @GetMapping("/profile")
    public ResponseEntity<UserDto> getProfile(Authentication authentication) {
        return ResponseEntity.ok(employeeService.getProfile(authentication.getName()));
    }

    @GetMapping("/shifts")
    public ResponseEntity<List<ShiftDto>> getShifts(Authentication authentication) {
        return ResponseEntity.ok(employeeService.getEmployeeShifts(authentication.getName()));
    }

    @GetMapping("/notifications")
    public ResponseEntity<List<NotificationDto>> getNotifications(Authentication authentication) {
        User user = userRepository.findByEmail(authentication.getName()).orElseThrow();
        return ResponseEntity.ok(notificationService.getUserNotifications(user.getId()));
    }
}
