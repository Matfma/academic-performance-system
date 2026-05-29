package com.imsit.academic.controller;

import com.imsit.academic.model.Grade;
import com.imsit.academic.repository.GradeRepository;
import com.imsit.academic.repository.StudentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/grades")
@CrossOrigin(origins = "*")
public class GradesController {

    @Autowired private GradeRepository   gradeRepository;
    @Autowired private StudentRepository studentRepository;

    // GET /api/grades/all — все оценки (администрация)
    @GetMapping("/all")
    public ResponseEntity<?> getAllGrades() {
        List<Map<String, Object>> result = gradeRepository.findAllWithDetails();
        return ResponseEntity.ok(result);
    }

    // GET /api/grades/group/{groupId}/discipline/{disciplineId} — преподаватель
    @GetMapping("/group/{groupId}/discipline/{disciplineId}")
    public ResponseEntity<?> getByGroupAndDisc(
            @PathVariable int groupId,
            @PathVariable int disciplineId) {
        List<Map<String, Object>> result =
                gradeRepository.findByGroupAndDiscipline(groupId, disciplineId);
        return ResponseEntity.ok(result);
    }

    // GET /api/grades/group/{groupId}/all — куратор
    @GetMapping("/group/{groupId}/all")
    public ResponseEntity<?> getByGroup(@PathVariable int groupId) {
        List<Map<String, Object>> result = gradeRepository.findByGroup(groupId);
        return ResponseEntity.ok(result);
    }

    // POST /api/grades/add — выставить оценку
    @PostMapping("/add")
    public ResponseEntity<?> addGrade(@RequestBody Map<String, Object> req) {
        try {
            int    studentId    = (int) req.get("studentId");
            int    disciplineId = (int) req.get("disciplineId");
            int    teacherId    = (int) req.get("teacherId");
            int    gradeTypeId  = (int) req.get("gradeTypeId");
            String ocenka       = (String) req.get("ocenka");
            int    semestr      = (int) req.get("semestr");

            // Проверяем статус студента
            String status = studentRepository.findStatusById(studentId);
            if ("Отчислен".equals(status))
                return ResponseEntity.status(400)
                        .body(Map.of("error", "Нельзя выставить оценку отчисленному студенту"));

            Grade grade = new Grade();
            grade.setStudentId(studentId);
            grade.setDisciplineId(disciplineId);
            grade.setTeacherId(teacherId);
            grade.setGradeTypeId(gradeTypeId);
            grade.setОценка(ocenka);
            grade.setSemestr(semestr);
            grade.setДатаВыставления(LocalDateTime.now());

            gradeRepository.save(grade);
            return ResponseEntity.ok(Map.of("message", "Оценка успешно выставлена"));

        } catch (Exception e) {
            return ResponseEntity.status(500)
                    .body(Map.of("error", "Ошибка: " + e.getMessage()));
        }
    }

    // PUT /api/grades/edit/{id} — редактировать оценку
    @PutMapping("/edit/{id}")
    public ResponseEntity<?> editGrade(
            @PathVariable int id,
            @RequestBody Map<String, Object> req) {
        Grade grade = gradeRepository.findById(id).orElse(null);
        if (grade == null)
            return ResponseEntity.status(404).body(Map.of("error", "Оценка не найдена"));
        grade.setОценка((String) req.get("ocenka"));
        gradeRepository.save(grade);
        return ResponseEntity.ok(Map.of("message", "Оценка обновлена"));
    }
}
