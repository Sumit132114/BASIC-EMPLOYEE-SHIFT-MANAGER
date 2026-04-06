package com.shiftmanager.service;

import com.shiftmanager.dto.ShiftDto;
import com.shiftmanager.dto.UserDto;
import com.shiftmanager.entity.Shift;
import com.shiftmanager.entity.User;
import com.shiftmanager.exception.ResourceNotFoundException;
import com.shiftmanager.repository.ShiftRepository;
import com.shiftmanager.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class EmployeeService {

    private final UserRepository userRepository;
    private final ShiftRepository shiftRepository;

    public UserDto getProfile(String email) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
        return mapToUserDto(user);
    }

    public List<ShiftDto> getEmployeeShifts(String email) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
        return shiftRepository.findByEmployeeIdOrderByShiftDateDesc(user.getId()).stream()
                .map(this::mapToShiftDto)
                .collect(Collectors.toList());
    }

    private UserDto mapToUserDto(User user) {
        UserDto dto = new UserDto();
        dto.setId(user.getId());
        dto.setFullName(user.getFullName());
        dto.setEmail(user.getEmail());
        dto.setPhoneNumber(user.getPhoneNumber());
        dto.setRole(user.getRole());
        dto.setCreatedAt(user.getCreatedAt());
        return dto;
    }

    private ShiftDto mapToShiftDto(Shift shift) {
        ShiftDto dto = new ShiftDto();
        dto.setId(shift.getId());
        dto.setEmployeeId(shift.getEmployee().getId());
        dto.setEmployeeName(shift.getEmployee().getFullName());
        dto.setShiftDate(shift.getShiftDate());
        dto.setStartTime(shift.getStartTime());
        dto.setEndTime(shift.getEndTime());
        dto.setStatus(shift.getStatus());
        dto.setNotes(shift.getNotes());
        dto.setCreatedById(shift.getCreatedBy() != null ? shift.getCreatedBy().getId() : null);
        dto.setCreatedAt(shift.getCreatedAt());
        return dto;
    }
}
