package com.imsit.academic.controller;

import com.imsit.academic.model.Student;
import com.imsit.academic.repository.StudentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/students")
@CrossOrigin(origins = "*")
public class StudentsController {

    @Autowired
    private StudentRepository studentRepository;

    // GET /api/students — все студенты (для администрации)
    @GetMapping
    public List<Student> getAll() {
        return studentRepository.findAll();
    }

    // GET /api/students/group/{groupId} — студенты конкретной группы
    @GetMapping("/group/{groupId}")
    public List<Student> getByGroup(@PathVariable int groupId) {
        return studentRepository.findByGroupId(groupId);
    }
}
