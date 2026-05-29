package com.imsit.academic.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "grades")
public class Grade {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;

    @Column(name = "student_id")
    private int studentId;

    @Column(name = "discipline_id")
    private int disciplineId;

    @Column(name = "teacher_id")
    private int teacherId;

    @Column(name = "grade_type_id")
    private int gradeTypeId;

    @Column(name = "оценка")
    private String оценка;

    @Column(name = "дата_выставления")
    private LocalDateTime датаВыставления;

    @Column(name = "семестр")
    private int semestr;

    @Column(name = "комментарий")
    private String комментарий;

    // Геттеры и сеттеры
    public int getId()                        { return id; }
    public int getStudentId()                 { return studentId; }
    public int getDisciplineId()              { return disciplineId; }
    public int getTeacherId()                 { return teacherId; }
    public int getGradeTypeId()               { return gradeTypeId; }
    public String getОценка()                 { return оценка; }
    public LocalDateTime getДатаВыставления() { return датаВыставления; }
    public int getSemestr()                   { return semestr; }

    public void setStudentId(int v)               { this.studentId = v; }
    public void setDisciplineId(int v)            { this.disciplineId = v; }
    public void setTeacherId(int v)               { this.teacherId = v; }
    public void setGradeTypeId(int v)             { this.gradeTypeId = v; }
    public void setОценка(String v)               { this.оценка = v; }
    public void setДатаВыставления(LocalDateTime v){ this.датаВыставления = v; }
    public void setSemestr(int v)                 { this.semestr = v; }
}
