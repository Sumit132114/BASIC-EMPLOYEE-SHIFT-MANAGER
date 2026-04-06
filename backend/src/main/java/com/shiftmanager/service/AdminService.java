package com.shiftmanager.service;

import com.shiftmanager.dto.CreateShiftRequest;
import com.shiftmanager.dto.RegisterRequest;
import com.shiftmanager.dto.ShiftDto;
import com.shiftmanager.dto.UserDto;
import com.shiftmanager.entity.Role;
import com.shiftmanager.entity.Shift;
import com.shiftmanager.entity.ShiftStatus;
import com.shiftmanager.entity.User;
import com.shiftmanager.exception.BadRequestException;
import com.shiftmanager.exception.ResourceNotFoundException;
import com.shiftmanager.repository.ShiftRepository;
import com.shiftmanager.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class AdminService {

    private final UserRepository userRepository;
    private final ShiftRepository shiftRepository;
    private final PasswordEncoder passwordEncoder;
    private final NotificationService notificationService;

    // --- Employee Management ---

    public List<UserDto> getAllEmployees() {
        return userRepository.findAll().stream()
                .map(this::mapToUserDto)
                .collect(Collectors.toList());
    }

    public UserDto createEmployee(RegisterRequest request) {
        if (userRepository.findByEmail(request.getEmail()).isPresent()) {
            throw new BadRequestException("Email is already registered");
        }

        User user = User.builder()
                .fullName(request.getFullName())
                .email(request.getEmail())
                .password(passwordEncoder.encode(request.getPassword()))
                .phoneNumber(request.getPhoneNumber())
                .role(Role.EMPLOYEE)
                .build();

        return mapToUserDto(userRepository.save(user));
    }

    public void deleteEmployee(Long id) {
        User user = userRepository.findById(id).orElseThrow(() -> new ResourceNotFoundException("Employee not found"));
        userRepository.delete(user);
    }
    
    // --- Shift Management ---
    
    public List<ShiftDto> getAllShifts() {
        return shiftRepository.findAll().stream()
                .map(this::mapToShiftDto)
                .collect(Collectors.toList());
    }

    @Transactional
    public ShiftDto createShift(CreateShiftRequest request, String adminEmail) {
        User admin = userRepository.findByEmail(adminEmail).orElseThrow(() -> new ResourceNotFoundException("Admin not found"));
        User employee = userRepository.findById(request.getEmployeeId()).orElseThrow(() -> new ResourceNotFoundException("Employee not found"));

        if (request.getStartTime().isAfter(request.getEndTime())) {
            throw new BadRequestException("End time must be after start time");
        }
        if (request.getShiftDate().isBefore(LocalDate.now())) {
            throw new BadRequestException("Shift date cannot be in the past");
        }

        List<Shift> existingShifts = shiftRepository.findByEmployeeIdAndShiftDate(employee.getId(), request.getShiftDate());
        for (Shift s : existingShifts) {
            if (s.getStatus() != ShiftStatus.CANCELLED) {
                if (request.getStartTime().isBefore(s.getEndTime()) && request.getEndTime().isAfter(s.getStartTime())) {
                    throw new BadRequestException("Employee already has an overlapping shift on this date");
                }
            }
        }

        Shift shift = Shift.builder()
                .employee(employee)
                .shiftDate(request.getShiftDate())
                .startTime(request.getStartTime())
                .endTime(request.getEndTime())
                .status(ShiftStatus.UPCOMING)
                .notes(request.getNotes())
                .createdBy(admin)
                .build();

        shift = shiftRepository.save(shift);

        String dateStr = shift.getShiftDate().format(DateTimeFormatter.ofPattern("dd MMM yyyy"));
        notificationService.createNotification(employee, "Your shift for " + dateStr + " has been assigned.");

        return mapToShiftDto(shift);
    }

    @Transactional
    public ShiftDto updateShiftStatus(Long id, ShiftStatus status) {
        Shift shift = shiftRepository.findById(id).orElseThrow(() -> new ResourceNotFoundException("Shift not found"));
        shift.setStatus(status);
        shift = shiftRepository.save(shift);
        
        String dateStr = shift.getShiftDate().format(DateTimeFormatter.ofPattern("dd MMM yyyy"));
        if(status == ShiftStatus.CANCELLED) {
           notificationService.createNotification(shift.getEmployee(), "Your shift for " + dateStr + " has been cancelled.");
        } else {
           notificationService.createNotification(shift.getEmployee(), "Your shift for " + dateStr + " timing has been updated.");
        }
        
        return mapToShiftDto(shift);
    }

    @Transactional
    public void deleteShift(Long id) {
        Shift shift = shiftRepository.findById(id).orElseThrow(() -> new ResourceNotFoundException("Shift not found"));
        String dateStr = shift.getShiftDate().format(DateTimeFormatter.ofPattern("dd MMM yyyy"));
        notificationService.createNotification(shift.getEmployee(), "Your shift for " + dateStr + " has been removed by Admin.");
        shiftRepository.delete(shift);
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
