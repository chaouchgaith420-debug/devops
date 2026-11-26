package fr.autoecole.service;

import fr.autoecole.dto.CreateDrivingSchoolRequest;
import fr.autoecole.dto.DrivingSchoolDto;
import fr.autoecole.dto.UpdateDrivingSchoolRequest;
import fr.autoecole.model.*;
import fr.autoecole.repository.DrivingSchoolRepository;
import fr.autoecole.repository.UserRepository;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
public class DrivingSchoolService {
    private final DrivingSchoolRepository drivingSchoolRepository;
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public DrivingSchoolService(DrivingSchoolRepository drivingSchoolRepository,
                                UserRepository userRepository,
                                PasswordEncoder passwordEncoder) {
        this.drivingSchoolRepository = drivingSchoolRepository;
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    public List<DrivingSchoolDto> findAll() {
        return drivingSchoolRepository.findAll().stream().map(this::toDto).toList();
    }

    public DrivingSchoolDto findById(String id) {
        return toDto(drivingSchoolRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Auto-ecole introuvable")));
    }

    @Transactional
    public DrivingSchoolDto create(CreateDrivingSchoolRequest req) {
        if (userRepository.existsByEmail(req.getAdminEmail())) {
            throw new RuntimeException("Cet email admin est deja utilise");
        }

        DrivingSchool school = drivingSchoolRepository.save(DrivingSchool.builder()
                .name(req.getName())
                .city(req.getCity())
                .address(req.getAddress())
                .phone(req.getPhone())
                .email(req.getEmail())
                .governorate(req.getGovernorate())
                .status(DrivingSchoolStatus.ACTIVE)
                .build());

        userRepository.save(User.builder()
                .email(req.getAdminEmail())
                .password(passwordEncoder.encode(req.getAdminPassword()))
                .firstName(req.getAdminFirstName())
                .lastName(req.getAdminLastName())
                .phone(req.getAdminPhone())
                .role(Role.ADMIN)
                .drivingSchool(school)
                .build());

        return toDto(school);
    }

    @Transactional
    public DrivingSchoolDto update(String id, UpdateDrivingSchoolRequest req) {
        DrivingSchool school = drivingSchoolRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Auto-ecole introuvable"));
        if (req.getName() != null) school.setName(req.getName());
        if (req.getCity() != null) school.setCity(req.getCity());
        if (req.getAddress() != null) school.setAddress(req.getAddress());
        if (req.getPhone() != null) school.setPhone(req.getPhone());
        if (req.getEmail() != null) school.setEmail(req.getEmail());
        if (req.getGovernorate() != null) school.setGovernorate(req.getGovernorate());
        if (req.getStatus() != null) school.setStatus(req.getStatus());
        return toDto(drivingSchoolRepository.save(school));
    }

    @Transactional
    public DrivingSchoolDto setStatus(String id, DrivingSchoolStatus status) {
        DrivingSchool school = drivingSchoolRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Auto-ecole introuvable"));
        school.setStatus(status);
        return toDto(drivingSchoolRepository.save(school));
    }

    public Map<String, Object> platformStats() {
        Map<String, Object> stats = new HashMap<>();
        stats.put("totalSchools", drivingSchoolRepository.count());
        stats.put("activeSchools", drivingSchoolRepository.countByStatus(DrivingSchoolStatus.ACTIVE));
        stats.put("suspendedSchools", drivingSchoolRepository.countByStatus(DrivingSchoolStatus.SUSPENDED));
        stats.put("totalAdmins", userRepository.findByRole(Role.ADMIN).size());
        stats.put("totalInstructors", userRepository.findByRole(Role.INSTRUCTOR).size());
        stats.put("totalStudents", userRepository.findByRole(Role.STUDENT).size());
        return stats;
    }

    private DrivingSchoolDto toDto(DrivingSchool school) {
        DrivingSchoolDto dto = DrivingSchoolDto.from(school);
        dto.adminCount = userRepository.countByDrivingSchoolIdAndRole(school.getId(), Role.ADMIN);
        dto.instructorCount = userRepository.countByDrivingSchoolIdAndRole(school.getId(), Role.INSTRUCTOR);
        dto.studentCount = userRepository.countByDrivingSchoolIdAndRole(school.getId(), Role.STUDENT);
        return dto;
    }
}
