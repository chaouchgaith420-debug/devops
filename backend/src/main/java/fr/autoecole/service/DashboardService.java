package fr.autoecole.service;

import fr.autoecole.model.*;
import fr.autoecole.repository.*;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.Map;

@Service
public class DashboardService {
    private final StudentRepository studentRepository;
    private final InstructorRepository instructorRepository;
    private final VehicleRepository vehicleRepository;
    private final LessonRepository lessonRepository;
    private final BookingRepository bookingRepository;
    private final PaymentRepository paymentRepository;

    public DashboardService(StudentRepository studentRepository, InstructorRepository instructorRepository,
                            VehicleRepository vehicleRepository, LessonRepository lessonRepository,
                            BookingRepository bookingRepository, PaymentRepository paymentRepository) {
        this.studentRepository = studentRepository;
        this.instructorRepository = instructorRepository;
        this.vehicleRepository = vehicleRepository;
        this.lessonRepository = lessonRepository;
        this.bookingRepository = bookingRepository;
        this.paymentRepository = paymentRepository;
    }

    public Map<String, Object> getDashboard() {
        LocalDateTime now = LocalDateTime.now();
        LocalDateTime startOfWeek = now.minusDays(now.getDayOfWeek().getValue() - 1).withHour(0).withMinute(0);
        LocalDateTime startOfMonth = now.withDayOfMonth(1).withHour(0).withMinute(0);

        double revenue = paymentRepository.findByStatusAndPaidAtAfter(PaymentStatus.PAID, startOfMonth)
                .stream().mapToDouble(Payment::getAmount).sum();

        var upcoming = lessonRepository.findByStartTimeAfterAndStatus(now, LessonStatus.SCHEDULED)
                .stream().limit(5).toList();

        var nearGoal = studentRepository.findAll().stream()
                .filter(s -> s.getStatus() == StudentStatus.ACTIVE)
                .filter(s -> s.getDrivingHours() >= s.getRequiredHours() * 0.8 && s.getDrivingHours() < s.getRequiredHours())
                .toList();

        long pendingBookings = bookingRepository.countByStatus(BookingStatus.PENDING);
        long overduePayments = paymentRepository.countByStatus(PaymentStatus.OVERDUE);
        long availableVehicles = vehicleRepository.findAll().stream()
                .filter(v -> v.getStatus() == VehicleStatus.AVAILABLE).count();

        var alerts = new java.util.ArrayList<Map<String, String>>();
        if (pendingBookings > 0) alerts.add(Map.of("type", "warning", "message", pendingBookings + " reservation(s) en attente"));
        if (overduePayments > 0) alerts.add(Map.of("type", "danger", "message", overduePayments + " paiement(s) en retard"));
        if (availableVehicles == 0) alerts.add(Map.of("type", "danger", "message", "Aucun vehicule disponible"));
        nearGoal.forEach(s -> alerts.add(Map.of("type", "info",
                "message", s.getUser().getFirstName() + " " + s.getUser().getLastName()
                        + " proche de l'objectif (" + s.getDrivingHours() + "/" + s.getRequiredHours() + "h)")));

        return Map.of(
                "stats", Map.of(
                        "totalStudents", studentRepository.count(),
                        "activeStudents", studentRepository.findAll().stream().filter(s -> s.getStatus() == StudentStatus.ACTIVE).count(),
                        "totalInstructors", instructorRepository.count(),
                        "totalVehicles", vehicleRepository.count(),
                        "availableVehicles", availableVehicles,
                        "lessonsThisWeek", lessonRepository.findByStartTimeBetween(startOfWeek, now.plusDays(7)).size(),
                        "lessonsThisMonth", lessonRepository.findByStartTimeBetween(startOfMonth, now.plusMonths(1)).size(),
                        "pendingBookings", pendingBookings,
                        "overduePayments", overduePayments,
                        "revenueThisMonth", revenue
                ),
                "upcomingLessons", upcoming,
                "alerts", alerts
        );
    }
}
