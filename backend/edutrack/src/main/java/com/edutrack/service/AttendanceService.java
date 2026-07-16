package com.edutrack.service;

import com.edutrack.model.Attendance;
import com.edutrack.repository.AttendanceRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class AttendanceService {

    private final AttendanceRepository attendanceRepository;

    public AttendanceService(AttendanceRepository attendanceRepository){
        this.attendanceRepository=attendanceRepository;
    }

    public List<Attendance> getAllAttendance(){
        return attendanceRepository.findAll();
    }

    public Attendance saveAttendance(Attendance attendance){
        return attendanceRepository.save(attendance);
    }

    public void deleteAttendance(Long id){
        attendanceRepository.deleteById(id);
    }

    public Attendance updateAttendance(Long id,Attendance attendance){

        Attendance existing=attendanceRepository.findById(id).orElseThrow();

        existing.setStudentId(attendance.getStudentId());
        existing.setAttendancePercentage(attendance.getAttendancePercentage());

        return attendanceRepository.save(existing);

    }
    public List<Attendance> getAttendanceByStudentId(Long studentId){

    return attendanceRepository.findByStudentId(studentId);

}

}