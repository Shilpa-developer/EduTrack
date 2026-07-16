package com.edutrack.service;

import com.edutrack.model.Exam;
import com.edutrack.repository.ExamRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ExamService {

    private final ExamRepository examRepository;

    public ExamService(ExamRepository examRepository){
        this.examRepository = examRepository;
    }

    public List<Exam> getAllExam(){
        return examRepository.findAll();
    }

    public Exam saveExam(Exam exam){
        return examRepository.save(exam);
    }

    public void deleteExam(Long id){
        examRepository.deleteById(id);
    }

    public Exam updateExam(Long id, Exam exam){

        Exam existing = examRepository.findById(id).orElseThrow();

        existing.setSubject(exam.getSubject());
        existing.setExamDate(exam.getExamDate());
        existing.setExamTime(exam.getExamTime());
        existing.setRoom(exam.getRoom());

        return examRepository.save(existing);

    }

}