package fr.autoecole.service;

import fr.autoecole.dto.CreateLessonRequest;
import fr.autoecole.model.*;
import fr.autoecole.repository.*;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class LessonService {
    private final LessonRepository lessonRepository;
    private final StudentRepository studentRepository;
    private final InstructorRepository instructorRepository;
    private final VehicleRepository vehicleRepository;
    private final NotificationRepository notificationRepository;

    public LessonService(LessonRepository lessonRepository, StudentRepository studentRepository,
                         InstructorRepository instructorRepository, VehicleRepository vehicleRepository,
                         NotificationRepository notificationRepository) {
        this.lessonRepository = lessonRepository;
        this.studentRepository = studentRepository;
        this.instructorRepository = instructorRepository;
        this.vehicleRepository = vehicleRepository;
        this.notificationRepository = notificationRepository;
    }

    public List<Lesson> findAll(LocalDateTime start, LocalDateTime end, String studentId, String instructorId) {
        if (start != null && end != null) {
            var lessons = lessonRepository.findByStartTimeBetween(start, end);
            return filter(lessons, studentId, instructorId);
        }
        if (studentId != null) return lessonRepository.findByStudentId(studentId);
        if (instructorId != null) return lessonRepository.findByInstructorId(instructorId);
        return lessonRepository.findAll();
    }

    private List<Lesson> filter(List<Lesson> lessons, String studentId, String instructorId) {
        return lessons.stream()
                .filter(l -> studentId == null || l.getStudent().getId().equals(studentId))
                .filter(l -> instructorId == null || l.getInstructor().getId().equals(instructorId))
                .toList();
    }

    @Transactional
    public Lesson create(CreateLessonRequest req) {
        Student student = studentRepository.findById(req.getStudentId()).orElseThrow();
        Instructor instructor = instructorRepository.findById(req.getInstructorId()).orElseThrow();
        Vehicle vehicle = req.getVehicleId() != null
                ? vehicleRepository.findById(req.getVehicleId()).orElse(null) : null;

        Lesson lesson = Lesson.builder()
                .student(student)
                .instructor(instructor)
                .vehicle(vehicle)
                .startTime(LocalDateTime.parse(req.getStartTime()))
                .endTime(LocalDateTime.parse(req.getEndTime()))
                .type(req.getType())
                .notes(req.getNotes())
                .hours(req.getHours())
                .build();
        lessonRepository.save(lesson);

        notificationRepository.save(Notification.builder()
                .user(student.getUser())
                .title("Nouvelle lecon planifiee")
                .message("Une lecon a ete planifiee.")
                .type("info")
                .build());

        return lesson;
    }

    @Transactional
    public Lesson updateStatus(String id, LessonStatus status, String notes) {
        Lesson lesson = lessonRepository.findById(id).orElseThrow();
        lesson.setStatus(status);
        if (notes != null) lesson.setNotes(notes);

        if (status == LessonStatus.COMPLETED
                && (lesson.getType() == LessonType.CONDUITE || lesson.getType() == LessonType.PARKING)) {
            Student student = lesson.getStudent();
            student.setDrivingHours(student.getDrivingHours() + lesson.getHours());
            studentRepository.save(student);

            if (student.getDrivingHours() >= student.getRequiredHours()) {
                notificationRepository.save(Notification.builder()
                        .user(student.getUser())
                        .title("Objectif atteint !")
                        .message("Felicitations ! Vous avez complete vos heures de conduite.")
                        .type("success")
                        .build());
            }
        }
        return lessonRepository.save(lesson);
    }

    @Transactional
    public void cancel(String id) {
        updateStatus(id, LessonStatus.CANCELLED, null);
    }
}
