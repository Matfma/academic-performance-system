package com.imsit.academic.repository;

import com.imsit.academic.model.Grade;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Map;

@Repository
public interface GradeRepository extends JpaRepository<Grade, Integer> {

    // Все оценки с полными данными — нативный SQL
    @Query(value = """
        SELECT
            g.id                AS id,
            s.id                AS studentId,
            s.фамилия           AS studentФамилия,
            s.имя               AS studentИмя,
            s.отчество          AS studentОтчество,
            d.наименование      AS disciplineНаименование,
            u.фамилия           AS teacherФамилия,
            g.оценка            AS оценка,
            g.семестр           AS semestr,
            g.дата_выставления  AS датаВыставления,
            gt.наименование     AS gradeTypeНаименование
        FROM grades g
        JOIN students    s  ON g.student_id    = s.id
        JOIN disciplines d  ON g.discipline_id = d.id
        JOIN users       u  ON g.teacher_id    = u.id
        JOIN grade_types gt ON g.grade_type_id = gt.id
        ORDER BY g.дата_выставления DESC
        """, nativeQuery = true)
    List<Map<String, Object>> findAllWithDetails();

    // Оценки по группе и дисциплине
    @Query(value = """
        SELECT
            g.id                AS id,
            s.id                AS studentId,
            s.фамилия           AS studentФамилия,
            s.имя               AS studentИмя,
            s.отчество          AS studentОтчество,
            d.наименование      AS disciplineНаименование,
            u.фамилия           AS teacherФамилия,
            g.оценка            AS оценка,
            g.семестр           AS semestr,
            g.дата_выставления  AS датаВыставления,
            gt.наименование     AS gradeTypeНаименование
        FROM grades g
        JOIN students    s  ON g.student_id    = s.id
        JOIN disciplines d  ON g.discipline_id = d.id
        JOIN users       u  ON g.teacher_id    = u.id
        JOIN grade_types gt ON g.grade_type_id = gt.id
        WHERE s.group_id      = :groupId
          AND g.discipline_id = :disciplineId
        ORDER BY s.фамилия
        """, nativeQuery = true)
    List<Map<String, Object>> findByGroupAndDiscipline(
            @Param("groupId")      int groupId,
            @Param("disciplineId") int disciplineId);

    // Все оценки группы
    @Query(value = """
        SELECT
            g.id                AS id,
            s.id                AS studentId,
            s.фамилия           AS studentФамилия,
            s.имя               AS studentИмя,
            s.отчество          AS studentОтчество,
            d.наименование      AS disciplineНаименование,
            u.фамилия           AS teacherФамилия,
            g.оценка            AS оценка,
            g.семестр           AS semestr,
            g.дата_выставления  AS датаВыставления,
            gt.наименование     AS gradeTypeНаименование
        FROM grades g
        JOIN students    s  ON g.student_id    = s.id
        JOIN disciplines d  ON g.discipline_id = d.id
        JOIN users       u  ON g.teacher_id    = u.id
        JOIN grade_types gt ON g.grade_type_id = gt.id
        WHERE s.group_id = :groupId
        ORDER BY s.фамилия
        """, nativeQuery = true)
    List<Map<String, Object>> findByGroup(@Param("groupId") int groupId);
}
