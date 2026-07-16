package com.edutrack.controller;

import com.edutrack.model.Attendance;
import com.edutrack.service.AttendanceService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/attendance")
@CrossOrigin(origins="*")
public class AttendanceController {

    private final AttendanceService attendanceService;

    public AttendanceController(AttendanceService attendanceService){
        this.attendanceService=attendanceService;
    }

    @GetMapping
    public List<Attendance> getAllAttendance(){
        return attendanceService.getAllAttendance();
    }

    @PostMapping
    public Attendance addAttendance(@RequestBody Attendance attendance){
        return attendanceService.saveAttendance(attendance);
    }

    @PutMapping("/{id}")
    public Attendance updateAttendance(@PathVariable Long id,
                                       @RequestBody Attendance attendance){

        return attendanceService.updateAttendance(id,attendance);

    }

    @DeleteMapping("/{id}")
    public void deleteAttendance(@PathVariable Long id){

        attendanceService.deleteAttendance(id);

    }
    @GetMapping("/student/{id}")
public List<Attendance> getAttendance(@PathVariable Long id){

    return attendanceService.getAttendanceByStudentId(id);

}

}