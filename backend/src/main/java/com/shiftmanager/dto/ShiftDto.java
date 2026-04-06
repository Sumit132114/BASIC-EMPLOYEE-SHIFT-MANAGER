package com.shiftmanager.dto;

import lombok.Data;
import com.shiftmanager.entity.ShiftStatus;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;

@Data
public class ShiftDto {
    private Long id;
    private Long employeeId;
    private String employeeName;
    private LocalDate shiftDate;
    private LocalTime startTime;
    private LocalTime endTime;
    private ShiftStatus status;
    private String notes;
    private Long createdById;
    private LocalDateTime createdAt;
}
