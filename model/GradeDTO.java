package com.imsit.academic.dto;

// DTO — объект передачи данных
// Возвращает оценку с полными именами студента, дисциплины и преподавателя
public class GradeDTO {

    private int    id;
    private int    studentId;
    private String studentФамилия;
    private String studentИмя;
    private String studentОтчество;
    private String disciplineНаименование;
    private String teacherФамилия;
    private String оценка;
    private int    семестр;
    private String датаВыставления;
    private String gradeTypeНаименование;

    // Конструктор
    public GradeDTO(int id, int studentId,
                    String studentФамилия, String studentИмя, String studentОтчество,
                    String disciplineНаименование,
                    String teacherФамилия,
                    String оценка, int семестр,
                    String датаВыставления,
                    String gradeTypeНаименование) {
        this.id                      = id;
        this.studentId               = studentId;
        this.studentФамилия          = studentФамилия;
        this.studentИмя              = studentИмя;
        this.studentОтчество         = studentОтчество;
        this.disciplineНаименование  = disciplineНаименование;
        this.teacherФамилия          = teacherФамилия;
        this.оценка                  = оценка;
        this.семестр                 = семестр;
        this.датаВыставления         = датаВыставления;
        this.gradeTypeНаименование   = gradeTypeНаименование;
    }

    // Геттеры — Jackson использует их для JSON
    public int    getId()                     { return id; }
    public int    getStudentId()              { return studentId; }
    public String getStudentФамилия()         { return studentФамилия; }
    public String getStudentИмя()             { return studentИмя; }
    public String getStudentОтчество()        { return studentОтчество; }
    public String getDisciplineНаименование() { return disciplineНаименование; }
    public String getTeacherФамилия()         { return teacherФамилия; }
    public String getОценка()                 { return оценка; }
    public int    getSemestr()                { return семестр; }
    public String getДатаВыставления()        { return датаВыставления; }
    public String getGradeTypeНаименование()  { return gradeTypeНаименование; }
}
