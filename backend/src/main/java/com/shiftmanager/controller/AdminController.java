package com.shiftmanager.controller;

import com.shiftmanager.dto.CreateShiftRequest;
import com.shiftmanager.dto.RegisterRequest;
import com.shiftmanager.dto.ShiftDto;
import com.shiftmanager.dto.UserDto;
import com.shiftmanager.entity.ShiftStatus;
import com.shiftmanager.service.AdminService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin")
@RequiredArgsConstructor
public class AdminController {

    private final AdminService adminService;

    // --- Employee Endpoints ---

    @GetMapping("/employees")
    public ResponseEntity<List<UserDto>> getAllEmployees() {
        return ResponseEntity.ok(adminService.getAllEmployees());
    }

    @PostMapping("/employees")
    public ResponseEntity<UserDto> createEmployee(@Valid @RequestBody RegisterRequest request) {
        return ResponseEntity.ok(adminService.createEmployee(request));
    }

    @DeleteMapping("/employees/{id}")
    public ResponseEntity<?> deleteEmployee(@PathVariable Long id) {
        adminService.deleteEmployee(id);
        return ResponseEntity.ok().build();
    }

    // --- Shift Endpoints ---

    @GetMapping("/shifts")
    public ResponseEntity<List<ShiftDto>> getAllShifts() {
        return ResponseEntity.ok(adminService.getAllShifts());
    }

    @PostMapping("/shifts")
    public ResponseEntity<ShiftDto> createShift(@Valid @RequestBody CreateShiftRequest request, Authentication authentication) {
        return ResponseEntity.ok(adminService.createShift(request, authentication.getName()));
    }

    @PutMapping("/shifts/{id}/status")
    public ResponseEntity<ShiftDto> updateShiftStatus(@PathVariable Long id, @RequestParam ShiftStatus status) {
        return ResponseEntity.ok(adminService.updateShiftStatus(id, status));
    }

    @DeleteMapping("/shifts/{id}")
    public ResponseEntity<?> deleteShift(@PathVariable Long id) {
        adminService.deleteShift(id);
        return ResponseEntity.ok().build();
    }
}
