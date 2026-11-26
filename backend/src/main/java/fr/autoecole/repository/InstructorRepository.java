package fr.autoecole.repository;

import fr.autoecole.model.Instructor;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface InstructorRepository extends JpaRepository<Instructor, String> {
    Optional<Instructor> findByUserId(String userId);
}
