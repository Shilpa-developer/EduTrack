package com.edutrack.controller;

import com.edutrack.model.Exam;
import com.edutrack.service.ExamService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/exams")
@CrossOrigin(origins = "*")
public class ExamController {

    private final ExamService examService;

    public ExamController(ExamService examService){
        this.examService = examService;
    }

    @GetMapping
    public List<Exam> getAllExam(){
        return examService.getAllExam();
    }

    @PostMapping
    public Exam addExam(@RequestBody Exam exam){
        return examService.saveExam(exam);
    }

    @PutMapping("/{id}")
    public Exam updateExam(@PathVariable Long id,
                           @RequestBody Exam exam){

        return examService.updateExam(id, exam);

    }

    @DeleteMapping("/{id}")
    public void deleteExam(@PathVariable Long id){

        examService.deleteExam(id);

    }

}