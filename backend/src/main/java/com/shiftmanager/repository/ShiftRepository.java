package com.shiftmanager.repository;

import com.shiftmanager.entity.Shift;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.time.LocalDate;

public interface ShiftRepository extends JpaRepository<Shift, Long> {
    List<Shift> findByEmployeeIdOrderByShiftDateDesc(Long employeeId);
    
    // For overlap validation
    List<Shift> findByEmployeeIdAndShiftDate(Long employeeId, LocalDate shiftDate);
}
