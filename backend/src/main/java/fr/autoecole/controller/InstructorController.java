package fr.autoecole.controller;

import fr.autoecole.dto.CreateInstructorRequest;
import fr.autoecole.model.*;
import fr.autoecole.repository.InstructorRepository;
import fr.autoecole.repository.UserRepository;
import jakarta.validation.Valid;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/instructors")
public class InstructorController {
    private final InstructorRepository instructorRepository;
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public InstructorController(InstructorRepository instructorRepository, UserRepository userRepository,
                               PasswordEncoder passwordEncoder) {
        this.instructorRepository = instructorRepository;
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @GetMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'STUDENT')")
    public List<Instructor> list() {
        return instructorRepository.findAll();
    }

    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    public Instructor create(@Valid @RequestBody CreateInstructorRequest req, @AuthenticationPrincipal User currentUser) {
        User user = userRepository.save(User.builder()
                .email(req.getEmail())
                .password(passwordEncoder.encode(req.getPassword()))
                .firstName(req.getFirstName())
                .lastName(req.getLastName())
                .phone(req.getPhone())
                .role(Role.INSTRUCTOR)
                .drivingSchool(currentUser.getDrivingSchool())
                .build());
        Instructor instructor = instructorRepository.save(Instructor.builder()
                .user(user).license(req.getLicense()).specialties(req.getSpecialties()).build());
        user.setInstructorProfile(instructor);
        return instructor;
    }
}
