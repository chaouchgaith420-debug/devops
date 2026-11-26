package fr.autoecole.repository;

import fr.autoecole.model.Booking;
import fr.autoecole.model.BookingStatus;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface BookingRepository extends JpaRepository<Booking, String> {
    List<Booking> findByStudentId(String studentId);
    List<Booking> findByInstructorId(String instructorId);
    long countByStatus(BookingStatus status);
}
