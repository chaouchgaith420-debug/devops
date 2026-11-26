package fr.autoecole.config;

import fr.autoecole.model.*;
import fr.autoecole.repository.*;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
public class DataInitializer implements CommandLineRunner {
    private final UserRepository userRepository;
    private final StudentRepository studentRepository;
    private final InstructorRepository instructorRepository;
    private final VehicleRepository vehicleRepository;
    private final DrivingSchoolRepository drivingSchoolRepository;
    private final PasswordEncoder passwordEncoder;

    public DataInitializer(UserRepository userRepository, StudentRepository studentRepository,
                           InstructorRepository instructorRepository, VehicleRepository vehicleRepository,
                           DrivingSchoolRepository drivingSchoolRepository, PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.studentRepository = studentRepository;
        this.instructorRepository = instructorRepository;
        this.vehicleRepository = vehicleRepository;
        this.drivingSchoolRepository = drivingSchoolRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public void run(String... args) {
        ensureSuperAdmin();
        if (drivingSchoolRepository.count() > 0) return;

        DrivingSchool carthage = drivingSchoolRepository.save(DrivingSchool.builder()
                .name("Auto-Ecole Carthage")
                .city("Tunis")
                .governorate("Tunis")
                .address("12 Avenue Habib Bourguiba, Tunis")
                .phone("+216 71 123 456")
                .email("contact@carthage.permiplus.tn")
                .status(DrivingSchoolStatus.ACTIVE)
                .build());

        DrivingSchool sfax = drivingSchoolRepository.save(DrivingSchool.builder()
                .name("Auto-Ecole El Medina")
                .city("Sfax")
                .governorate("Sfax")
                .address("45 Avenue Farhat Hached, Sfax")
                .phone("+216 74 987 654")
                .email("contact@medina.permiplus.tn")
                .status(DrivingSchoolStatus.ACTIVE)
                .build());

        userRepository.save(User.builder()
                .email("admin@carthage.permiplus.tn")
                .password(passwordEncoder.encode("admin123"))
                .firstName("Amine").lastName("Ben Salah")
                .role(Role.ADMIN).phone("+216 98 111 222")
                .drivingSchool(carthage).build());

        userRepository.save(User.builder()
                .email("admin@medina.permiplus.tn")
                .password(passwordEncoder.encode("admin123"))
                .firstName("Sarra").lastName("Trabelsi")
                .role(Role.ADMIN).phone("+216 97 333 444")
                .drivingSchool(sfax).build());

        User moniteur = userRepository.save(User.builder()
                .email("moniteur@carthage.permiplus.tn")
                .password(passwordEncoder.encode("moniteur123"))
                .firstName("Karim").lastName("Jebali")
                .role(Role.INSTRUCTOR).phone("+216 22 555 666")
                .drivingSchool(carthage).build());
        Instructor moniteurProfile = instructorRepository.save(Instructor.builder()
                .user(moniteur).license("B").specialties("B, boite manuelle").build());
        moniteur.setInstructorProfile(moniteurProfile);

        User eleve = userRepository.save(User.builder()
                .email("eleve@permiplus.tn")
                .password(passwordEncoder.encode("eleve123"))
                .firstName("Youssef").lastName("Gharbi")
                .role(Role.STUDENT).phone("+216 20 777 888")
                .drivingSchool(carthage).build());
        Student eleveProfile = studentRepository.save(Student.builder()
                .user(eleve).address("Cite Olympique, Tunis")
                .licenseType("B").drivingHours(8).requiredHours(20).theoryPassed(true).build());
        eleve.setStudentProfile(eleveProfile);

        vehicleRepository.save(Vehicle.builder()
                .brand("Renault").model("Clio").plateNumber("123 TU 456")
                .year(2022).drivingSchool(carthage).build());
        vehicleRepository.save(Vehicle.builder()
                .brand("Peugeot").model("208").plateNumber("789 TU 012")
                .year(2023).drivingSchool(carthage).build());
        vehicleRepository.save(Vehicle.builder()
                .brand("Hyundai").model("i10").plateNumber("345 SF 678")
                .year(2021).gearbox("automatic").drivingSchool(sfax).build());

        System.out.println("Permi+ - donnees de demo initialisees");
        System.out.println("   Super Admin : superadmin@permiplus.tn / SuperAdmin123");
        System.out.println("   Admin ecole : admin@carthage.permiplus.tn / admin123");
        System.out.println("   Moniteur    : moniteur@carthage.permiplus.tn / moniteur123");
        System.out.println("   Eleve       : eleve@permiplus.tn / eleve123");
    }

    private void ensureSuperAdmin() {
        if (userRepository.findByEmail("superadmin@permiplus.tn").isPresent()) return;
        userRepository.save(User.builder()
                .email("superadmin@permiplus.tn")
                .password(passwordEncoder.encode("SuperAdmin123"))
                .firstName("Super").lastName("Admin")
                .role(Role.SUPER_ADMIN)
                .phone("+216 71 000 000")
                .build());
        System.out.println("Super Admin Permi+ cree : superadmin@permiplus.tn / SuperAdmin123");
    }
}
