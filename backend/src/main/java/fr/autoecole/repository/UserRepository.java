package fr.autoecole.repository;

import fr.autoecole.model.Role;
import fr.autoecole.model.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface UserRepository extends JpaRepository<User, String> {
    Optional<User> findByEmail(String email);
    List<User> findByRole(Role role);
    long countByDrivingSchoolIdAndRole(String drivingSchoolId, Role role);
    List<User> findByDrivingSchoolId(String drivingSchoolId);
    boolean existsByEmail(String email);
}
