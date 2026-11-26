package fr.autoecole.repository;

import fr.autoecole.model.Lesson;
import fr.autoecole.model.LessonStatus;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDateTime;
import java.util.List;

public interface LessonRepository extends JpaRepository<Lesson, String> {
    List<Lesson> findByStartTimeBetween(LocalDateTime start, LocalDateTime end);
    List<Lesson> findByStudentId(String studentId);
    List<Lesson> findByInstructorId(String instructorId);
    List<Lesson> findByStartTimeAfterAndStatus(LocalDateTime after, LessonStatus status);
    long countByStartTimeAfterAndStatusNot(LocalDateTime after, LessonStatus status);
}
