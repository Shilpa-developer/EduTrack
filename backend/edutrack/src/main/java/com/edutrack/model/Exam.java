package com.edutrack.model;

import jakarta.persistence.*;

@Entity
@Table(name="exams")
public class Exam {

    @Id
    @GeneratedValue(strategy=GenerationType.IDENTITY)
    private Long id;

    private String subject;
    private String examDate;
    private String examTime;
    private String room;

    public Exam(){}

    public Long getId(){ return id; }
    public void setId(Long id){ this.id=id; }

    public String getSubject(){ return subject; }
    public void setSubject(String subject){ this.subject=subject; }

    public String getExamDate(){ return examDate; }
    public void setExamDate(String examDate){ this.examDate=examDate; }

    public String getExamTime(){ return examTime; }
    public void setExamTime(String examTime){ this.examTime=examTime; }

    public String getRoom(){ return room; }
    public void setRoom(String room){ this.room=room; }

}