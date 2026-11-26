package fr.autoecole.service;

import fr.autoecole.dto.CreateBookingRequest;
import fr.autoecole.model.*;
import fr.autoecole.repository.*;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class BookingService {
    private final BookingRepository bookingRepository;
    private final StudentRepository studentRepository;
    private final InstructorRepository instructorRepository;
    private final UserRepository userRepository;
    private final NotificationRepository notificationRepository;

    public BookingService(BookingRepository bookingRepository, StudentRepository studentRepository,
                          InstructorRepository instructorRepository, UserRepository userRepository,
                          NotificationRepository notificationRepository) {
        this.bookingRepository = bookingRepository;
        this.studentRepository = studentRepository;
        this.instructorRepository = instructorRepository;
        this.userRepository = userRepository;
        this.notificationRepository = notificationRepository;
    }

    public List<Booking> findAll() {
        return bookingRepository.findAll();
    }

    public List<Booking> findForUser(User user) {
        if (user.getRole() == Role.STUDENT) {
            return studentRepository.findByUserId(user.getId())
                    .map(s -> bookingRepository.findByStudentId(s.getId()))
                    .orElse(List.of());
        }
        if (user.getRole() == Role.INSTRUCTOR) {
            return instructorRepository.findByUserId(user.getId())
                    .map(i -> bookingRepository.findByInstructorId(i.getId()))
                    .orElse(bookingRepository.findAll());
        }
        return bookingRepository.findAll();
    }

    @Transactional
    public Booking create(CreateBookingRequest req, User currentUser) {
        Student student;
        if (currentUser.getRole() == Role.STUDENT) {
            student = studentRepository.findByUserId(currentUser.getId()).orElseThrow();
        } else {
            student = studentRepository.findById(req.getStudentId()).orElseThrow();
        }

        Instructor instructor = req.getInstructorId() != null
                ? instructorRepository.findById(req.getInstructorId()).orElse(null) : null;

        Booking booking = Booking.builder()
                .student(student)
                .instructor(instructor)
                .preferredDate(LocalDateTime.parse(req.getPreferredDate()))
                .preferredTime(req.getPreferredTime())
                .duration(req.getDuration())
                .notes(req.getNotes())
                .build();
        bookingRepository.save(booking);

        userRepository.findByRole(Role.ADMIN).forEach(admin ->
                notificationRepository.save(Notification.builder()
                        .user(admin)
                        .title("Nouvelle reservation")
                        .message("Demande de reservation recue.")
                        .type("info")
                        .build())
        );

        return booking;
    }

    @Transactional
    public Booking updateStatus(String id, BookingStatus status, String instructorId) {
        Booking booking = bookingRepository.findById(id).orElseThrow();
        booking.setStatus(status);
        if (instructorId != null) {
            booking.setInstructor(instructorRepository.findById(instructorId).orElse(null));
        }
        bookingRepository.save(booking);

        String msg = status == BookingStatus.CONFIRMED
                ? "Votre reservation a ete confirmee."
                : status == BookingStatus.REJECTED ? "Votre reservation a ete refusee." : null;

        if (msg != null) {
            notificationRepository.save(Notification.builder()
                    .user(booking.getStudent().getUser())
                    .title(status == BookingStatus.CONFIRMED ? "Reservation confirmee" : "Reservation refusee")
                    .message(msg)
                    .type(status == BookingStatus.CONFIRMED ? "success" : "warning")
                    .build());
        }
        return booking;
    }
}
