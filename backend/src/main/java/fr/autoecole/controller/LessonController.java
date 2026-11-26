package fr.autoecole.controller;

import fr.autoecole.dto.CreateLessonRequest;
import fr.autoecole.dto.StatusUpdateRequest;
import fr.autoecole.model.*;
import fr.autoecole.repository.InstructorRepository;
import fr.autoecole.repository.StudentRepository;
import fr.autoecole.service.LessonService;
import jakarta.validation.Valid;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;

@RestController
@RequestMapping("/api/lessons")
public class LessonController {
    private final LessonService lessonService;
    private final StudentRepository studentRepository;
    private final InstructorRepository instructorRepository;

    public LessonController(LessonService lessonService, StudentRepository studentRepository,
                            InstructorRepository instructorRepository) {
        this.lessonService = lessonService;
        this.studentRepository = studentRepository;
        this.instructorRepository = instructorRepository;
    }

    @GetMapping
    public List<Lesson> list(
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime start,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime end,
            @RequestParam(required = false) String studentId,
            @RequestParam(required = false) String instructorId,
            @AuthenticationPrincipal User user) {

        if (user.getRole() == Role.INSTRUCTOR) {
            instructorId = instructorRepository.findByUserId(user.getId()).map(Instructor::getId).orElse(instructorId);
        }
        if (user.getRole() == Role.STUDENT) {
            studentId = studentRepository.findByUserId(user.getId()).map(Student::getId).orElse(studentId);
        }
        return lessonService.findAll(start, end, studentId, instructorId);
    }

    @PostMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'INSTRUCTOR')")
    public Lesson create(@Valid @RequestBody CreateLessonRequest req) {
        return lessonService.create(req);
    }

    @PatchMapping("/{id}/status")
    @PreAuthorize("hasAnyRole('ADMIN', 'INSTRUCTOR')")
    public Lesson updateStatus(@PathVariable String id, @RequestBody StatusUpdateRequest req) {
        return lessonService.updateStatus(id, req.getStatus(), req.getNotes());
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public void cancel(@PathVariable String id) {
        lessonService.cancel(id);
    }
}
