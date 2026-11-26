package fr.autoecole.repository;

import fr.autoecole.model.Payment;
import fr.autoecole.model.PaymentStatus;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDateTime;
import java.util.List;

public interface PaymentRepository extends JpaRepository<Payment, String> {
    List<Payment> findByStudentId(String studentId);
    long countByStatus(PaymentStatus status);
    List<Payment> findByStatusAndPaidAtAfter(PaymentStatus status, LocalDateTime after);
}
