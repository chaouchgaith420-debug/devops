package fr.autoecole.controller;

import fr.autoecole.dto.CreatePaymentRequest;
import fr.autoecole.dto.StatusUpdateRequest;
import fr.autoecole.model.*;
import fr.autoecole.repository.NotificationRepository;
import fr.autoecole.repository.PaymentRepository;
import fr.autoecole.repository.StudentRepository;
import jakarta.validation.Valid;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;

@RestController
@RequestMapping("/api/payments")
public class PaymentController {
    private final PaymentRepository paymentRepository;
    private final StudentRepository studentRepository;
    private final NotificationRepository notificationRepository;

    public PaymentController(PaymentRepository paymentRepository, StudentRepository studentRepository,
                            NotificationRepository notificationRepository) {
        this.paymentRepository = paymentRepository;
        this.studentRepository = studentRepository;
        this.notificationRepository = notificationRepository;
    }

    @GetMapping
    @PreAuthorize("hasRole('ADMIN')")
    public List<Payment> list(@RequestParam(required = false) PaymentStatus status,
                              @RequestParam(required = false) String studentId) {
        if (studentId != null) return paymentRepository.findByStudentId(studentId);
        if (status != null) return paymentRepository.findAll().stream().filter(p -> p.getStatus() == status).toList();
        return paymentRepository.findAll();
    }

    @GetMapping("/student/{studentId}")
    public List<Payment> byStudent(@PathVariable String studentId) {
        return paymentRepository.findByStudentId(studentId);
    }

    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    public Payment create(@Valid @RequestBody CreatePaymentRequest req) {
        Student student = studentRepository.findById(req.getStudentId()).orElseThrow();
        Payment payment = Payment.builder()
                .student(student)
                .amount(req.getAmount())
                .method(req.getMethod())
                .status(req.getStatus())
                .description(req.getDescription())
                .paidAt(req.getStatus() == PaymentStatus.PAID ? LocalDateTime.now() : null)
                .dueDate(req.getDueDate() != null ? LocalDateTime.parse(req.getDueDate()) : null)
                .build();
        paymentRepository.save(payment);

        notificationRepository.save(Notification.builder()
                .user(student.getUser())
                .title("Nouveau paiement")
                .message("Un paiement de " + req.getAmount() + " TND a ete enregistre.")
                .type(req.getStatus() == PaymentStatus.PAID ? "success" : "info")
                .build());

        return payment;
    }

    @PatchMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public Payment update(@PathVariable String id, @RequestBody StatusUpdateRequest req) {
        Payment payment = paymentRepository.findById(id).orElseThrow();
        if (req.getPaymentStatus() != null) {
            payment.setStatus(req.getPaymentStatus());
            if (req.getPaymentStatus() == PaymentStatus.PAID) payment.setPaidAt(LocalDateTime.now());
        }
        if (req.getAmount() != null) payment.setAmount(req.getAmount());
        if (req.getMethod() != null) payment.setMethod(req.getMethod());
        return paymentRepository.save(payment);
    }
}
