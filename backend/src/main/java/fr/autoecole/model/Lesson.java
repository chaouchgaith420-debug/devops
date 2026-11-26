package fr.autoecole.model;

import jakarta.persistence.*;

import java.time.LocalDateTime;

@Entity
@Table(name = "lessons")
public class Lesson {
    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private String id;

    @ManyToOne
    @JoinColumn(name = "student_id")
    private Student student;

    @ManyToOne
    @JoinColumn(name = "instructor_id")
    private Instructor instructor;

    @ManyToOne
    @JoinColumn(name = "vehicle_id")
    private Vehicle vehicle;

    private LocalDateTime startTime;
    private LocalDateTime endTime;

    @Enumerated(EnumType.STRING)
    private LessonType type = LessonType.CONDUITE;

    @Enumerated(EnumType.STRING)
    private LessonStatus status = LessonStatus.SCHEDULED;

    private String notes;
    private double hours = 1;
    private LocalDateTime createdAt;

    public Lesson() {}

    @PrePersist
    void onCreate() { createdAt = LocalDateTime.now(); }

    public static Builder builder() { return new Builder(); }

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }
    public Student getStudent() { return student; }
    public void setStudent(Student student) { this.student = student; }
    public Instructor getInstructor() { return instructor; }
    public void setInstructor(Instructor instructor) { this.instructor = instructor; }
    public Vehicle getVehicle() { return vehicle; }
    public void setVehicle(Vehicle vehicle) { this.vehicle = vehicle; }
    public LocalDateTime getStartTime() { return startTime; }
    public void setStartTime(LocalDateTime startTime) { this.startTime = startTime; }
    public LocalDateTime getEndTime() { return endTime; }
    public void setEndTime(LocalDateTime endTime) { this.endTime = endTime; }
    public LessonType getType() { return type; }
    public void setType(LessonType type) { this.type = type; }
    public LessonStatus getStatus() { return status; }
    public void setStatus(LessonStatus status) { this.status = status; }
    public String getNotes() { return notes; }
    public void setNotes(String notes) { this.notes = notes; }
    public double getHours() { return hours; }
    public void setHours(double hours) { this.hours = hours; }
    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }

    public static class Builder {
        private final Lesson l = new Lesson();
        public Builder student(Student v) { l.student = v; return this; }
        public Builder instructor(Instructor v) { l.instructor = v; return this; }
        public Builder vehicle(Vehicle v) { l.vehicle = v; return this; }
        public Builder startTime(LocalDateTime v) { l.startTime = v; return this; }
        public Builder endTime(LocalDateTime v) { l.endTime = v; return this; }
        public Builder type(LessonType v) { l.type = v; return this; }
        public Builder notes(String v) { l.notes = v; return this; }
        public Builder hours(double v) { l.hours = v; return this; }
        public Lesson build() { return l; }
    }
}
