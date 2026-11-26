package fr.autoecole.service;

import fr.autoecole.dto.CreateStudentRequest;
import fr.autoecole.dto.UpdateStudentRequest;
import fr.autoecole.model.*;
import fr.autoecole.repository.*;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class StudentService {
    private final StudentRepository studentRepository;
    private final UserRepository userRepository;
    private final NotificationRepository notificationRepository;
    private final PasswordEncoder passwordEncoder;

    public StudentService(StudentRepository studentRepository, UserRepository userRepository,
                          NotificationRepository notificationRepository, PasswordEncoder passwordEncoder) {
        this.studentRepository = studentRepository;
        this.userRepository = userRepository;
        this.notificationRepository = notificationRepository;
        this.passwordEncoder = passwordEncoder;
    }

    public List<Student> findAll() {
        return studentRepository.findAll();
    }

    public Student findById(String id) {
        return studentRepository.findById(id).orElseThrow(() -> new RuntimeException("Eleve introuvable"));
    }

    @Transactional
    public Student create(CreateStudentRequest req, User currentUser) {
        User user = User.builder()
                .email(req.getEmail())
                .password(passwordEncoder.encode(req.getPassword()))
                .firstName(req.getFirstName())
                .lastName(req.getLastName())
                .phone(req.getPhone())
                .role(Role.STUDENT)
                .drivingSchool(currentUser.getDrivingSchool())
                .build();
        userRepository.save(user);

        Student student = Student.builder()
                .user(user)
                .address(req.getAddress())
                .licenseType(req.getLicenseType())
                .requiredHours(req.getRequiredHours())
                .build();
        user.setStudentProfile(student);
        studentRepository.save(student);

        notificationRepository.save(Notification.builder()
                .user(user)
                .title("Bienvenue !")
                .message("Votre compte eleve a ete cree.")
                .type("info")
                .build());

        return student;
    }

    @Transactional
    public Student update(String id, UpdateStudentRequest req) {
        Student student = findById(id);
        if (req.getStatus() != null) student.setStatus(req.getStatus());
        if (req.getTheoryPassed() != null) student.setTheoryPassed(req.getTheoryPassed());
        if (req.getDrivingHours() != null) student.setDrivingHours(req.getDrivingHours());
        if (req.getRequiredHours() != null) student.setRequiredHours(req.getRequiredHours());
        if (req.getAddress() != null) student.setAddress(req.getAddress());
        if (req.getLicenseType() != null) student.setLicenseType(req.getLicenseType());
        return studentRepository.save(student);
    }

    @Transactional
    public void delete(String id) {
        Student student = findById(id);
        userRepository.delete(student.getUser());
    }
}
