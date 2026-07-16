package com.edutrack.controller;

import com.edutrack.model.Mark;
import com.edutrack.service.MarkService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/marks")
@CrossOrigin(origins="*")
public class MarkController {

    private final MarkService markService;

    public MarkController(MarkService markService){
        this.markService = markService;
    }

    @GetMapping
    public List<Mark> getAllMarks(){

        return markService.getAllMarks();

    }

    @GetMapping("/student/{id}")
    public List<Mark> getMarks(@PathVariable Long id){

        return markService.getMarksByStudentId(id);

    }
    

    @PostMapping
    public Mark addMark(@RequestBody Mark mark){

        return markService.saveMark(mark);

    }
@PutMapping("/{id}")
public Mark updateMark(@PathVariable Long id,
                       @RequestBody Mark mark){

    return markService.updateMark(id, mark);

}
    @DeleteMapping("/{id}")
    public void deleteMark(@PathVariable Long id){

        markService.deleteMark(id);

    }

}
