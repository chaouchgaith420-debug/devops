package fr.autoecole.repository;

import fr.autoecole.model.DrivingSchool;
import fr.autoecole.model.DrivingSchoolStatus;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface DrivingSchoolRepository extends JpaRepository<DrivingSchool, String> {
    List<DrivingSchool> findByStatus(DrivingSchoolStatus status);
    long countByStatus(DrivingSchoolStatus status);
}
