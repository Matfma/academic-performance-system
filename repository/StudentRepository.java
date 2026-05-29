package com.imsit.academic.repository;

import com.imsit.academic.model.Student;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface StudentRepository extends JpaRepository<Student, Integer> {

    // Статус студента по id
    @Query(value = "SELECT статус FROM students WHERE id = :id",
            nativeQuery = true)
    String findStatusById(@Param("id") int id);

    // Студенты конкретной группы
    @Query(value = "SELECT * FROM students WHERE group_id = :groupId ORDER BY фамилия",
            nativeQuery = true)
    List<Student> findByGroupId(@Param("groupId") int groupId);
}
