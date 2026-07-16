package com.edutrack.service;

import com.edutrack.model.Attendance;
import com.edutrack.model.Student;
import com.edutrack.repository.StudentRepository;
import org.springframework.stereotype.Service;
import com.edutrack.model.Attendance;
import com.edutrack.repository.AttendanceRepository;
import com.edutrack.repository.MarkRepository;

import java.util.List;

@Service
public class StudentService {

    private final StudentRepository studentRepository;
    private final AttendanceRepository attendanceRepository;
    private final MarkRepository markRepository;

   public StudentService(StudentRepository studentRepository,
                      AttendanceRepository attendanceRepository,
                      MarkRepository markRepository){

    this.studentRepository = studentRepository;
    this.attendanceRepository = attendanceRepository;
    this.markRepository = markRepository;

}
    public Student updateStudent(Long id, Student student){

    Student existing = studentRepository.findById(id).orElseThrow();

    existing.setRegisterNumber(student.getRegisterNumber());
    existing.setName(student.getName());
    existing.setDepartment(student.getDepartment());
    existing.setYear(student.getYear());
    existing.setEmail(student.getEmail());
    existing.setPhone(student.getPhone());

    return studentRepository.save(existing);

}

    // Save student
 public Student saveStudent(Student student){

    Student saved = studentRepository.save(student);

    Attendance attendance = new Attendance();

    attendance.setStudentId(saved.getId());

    attendance.setAttendancePercentage(0);

    attendanceRepository.save(attendance);

    return saved;

}
    // Get all students
    public List<Student> getAllStudents() {
        return studentRepository.findAll();
    }

    // Get student by ID
    public Student getStudentById(Long id) {
        return studentRepository.findById(id).orElse(null);
    }

    // Delete student
 public void deleteStudent(Long id){

    attendanceRepository.deleteByStudentId(id);

    markRepository.deleteByStudentId(id);

    studentRepository.deleteById(id);

}

    public Student login(String email){

    return studentRepository.findByEmail(email).orElse(null);

}
}
