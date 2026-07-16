package com.edutrack.service;

import com.edutrack.model.Mark;
import com.edutrack.repository.MarkRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class MarkService {

    private final MarkRepository markRepository;

    public MarkService(MarkRepository markRepository) {
        this.markRepository = markRepository;
    }

    public List<Mark> getAllMarks() {
        return markRepository.findAll();
    }

    public List<Mark> getMarksByStudentId(Long studentId){
        return markRepository.findByStudentId(studentId);
    }

    public Mark saveMark(Mark mark) {
        return markRepository.save(mark);
    }

    public void deleteMark(Long id) {
        markRepository.deleteById(id);
    }
    public Mark updateMark(Long id, Mark mark){

    Mark existing = markRepository.findById(id).orElseThrow();

    existing.setStudentId(mark.getStudentId());
    existing.setSubject(mark.getSubject());
    existing.setInternal1(mark.getInternal1());
    existing.setInternal2(mark.getInternal2());
    existing.setSemester(mark.getSemester());

    return markRepository.save(existing);

}

}