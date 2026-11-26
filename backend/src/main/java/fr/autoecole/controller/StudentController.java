package fr.autoecole.controller;

import fr.autoecole.dto.CreateStudentRequest;
import fr.autoecole.dto.UpdateStudentRequest;
import fr.autoecole.model.Student;
import fr.autoecole.model.User;
import fr.autoecole.service.StudentService;
import jakarta.validation.Valid;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/students")
public class StudentController {
    private final StudentService studentService;

    public StudentController(StudentService studentService) {
        this.studentService = studentService;
    }

    @GetMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'INSTRUCTOR')")
    public List<Student> list() {
        return studentService.findAll();
    }

    @GetMapping("/{id}")
    public Student get(@PathVariable String id) {
        return studentService.findById(id);
    }

    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    public Student create(@Valid @RequestBody CreateStudentRequest req, @AuthenticationPrincipal User user) {
        return studentService.create(req, user);
    }

    @PatchMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public Student update(@PathVariable String id, @RequestBody UpdateStudentRequest req) {
        return studentService.update(id, req);
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public void delete(@PathVariable String id) {
        studentService.delete(id);
    }
}
