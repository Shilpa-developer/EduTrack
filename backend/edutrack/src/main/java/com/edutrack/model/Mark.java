package com.edutrack.model;

import jakarta.persistence.*;

@Entity
@Table(name="marks")
public class Mark {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Long studentId;

    private String subject;

    private int internal1;

    private int internal2;

    private int semester;

    public Mark() {
    }

    public Mark(Long id, Long studentId, String subject, int internal1, int internal2, int semester) {
        this.id = id;
        this.studentId = studentId;
        this.subject = subject;
        this.internal1 = internal1;
        this.internal2 = internal2;
        this.semester = semester;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Long getStudentId() {
        return studentId;
    }

    public void setStudentId(Long studentId) {
        this.studentId = studentId;
    }

    public String getSubject() {
        return subject;
    }

    public void setSubject(String subject) {
        this.subject = subject;
    }

    public int getInternal1() {
        return internal1;
    }

    public void setInternal1(int internal1) {
        this.internal1 = internal1;
    }

    public int getInternal2() {
        return internal2;
    }

    public void setInternal2(int internal2) {
        this.internal2 = internal2;
    }

    public int getSemester() {
        return semester;
    }

    public void setSemester(int semester) {
        this.semester = semester;
    }
}