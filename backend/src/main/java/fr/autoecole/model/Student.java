package fr.autoecole.model;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.persistence.*;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "students")
@JsonIgnoreProperties({"lessons", "bookings", "payments"})
public class Student {
    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private String id;

    @OneToOne
    @JoinColumn(name = "user_id", unique = true)
    @JsonIgnoreProperties({"studentProfile", "instructorProfile", "notifications", "password"})
    private User user;

    private String address;
    private String licenseType = "B";
    private boolean theoryPassed = false;
    private double drivingHours = 0;
    private double requiredHours = 20;

    @Enumerated(EnumType.STRING)
    private StudentStatus status = StudentStatus.ACTIVE;

    private LocalDateTime enrolledAt;

    @OneToMany(mappedBy = "student")
    private List<Lesson> lessons = new ArrayList<>();

    @OneToMany(mappedBy = "student")
    private List<Booking> bookings = new ArrayList<>();

    @OneToMany(mappedBy = "student")
    private List<Payment> payments = new ArrayList<>();

    public Student() {}

    @PrePersist
    void onCreate() { enrolledAt = LocalDateTime.now(); }

    public static Builder builder() { return new Builder(); }

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }
    public User getUser() { return user; }
    public void setUser(User user) { this.user = user; }
    public String getAddress() { return address; }
    public void setAddress(String address) { this.address = address; }
    public String getLicenseType() { return licenseType; }
    public void setLicenseType(String licenseType) { this.licenseType = licenseType; }
    public boolean isTheoryPassed() { return theoryPassed; }
    public void setTheoryPassed(boolean theoryPassed) { this.theoryPassed = theoryPassed; }
    public double getDrivingHours() { return drivingHours; }
    public void setDrivingHours(double drivingHours) { this.drivingHours = drivingHours; }
    public double getRequiredHours() { return requiredHours; }
    public void setRequiredHours(double requiredHours) { this.requiredHours = requiredHours; }
    public StudentStatus getStatus() { return status; }
    public void setStatus(StudentStatus status) { this.status = status; }
    public LocalDateTime getEnrolledAt() { return enrolledAt; }
    public void setEnrolledAt(LocalDateTime enrolledAt) { this.enrolledAt = enrolledAt; }
    public List<Lesson> getLessons() { return lessons; }
    public void setLessons(List<Lesson> lessons) { this.lessons = lessons; }
    public List<Booking> getBookings() { return bookings; }
    public void setBookings(List<Booking> bookings) { this.bookings = bookings; }
    public List<Payment> getPayments() { return payments; }
    public void setPayments(List<Payment> payments) { this.payments = payments; }

    public static class Builder {
        private final Student s = new Student();
        public Builder user(User v) { s.user = v; return this; }
        public Builder address(String v) { s.address = v; return this; }
        public Builder licenseType(String v) { s.licenseType = v; return this; }
        public Builder theoryPassed(boolean v) { s.theoryPassed = v; return this; }
        public Builder drivingHours(double v) { s.drivingHours = v; return this; }
        public Builder requiredHours(double v) { s.requiredHours = v; return this; }
        public Builder status(StudentStatus v) { s.status = v; return this; }
        public Student build() { return s; }
    }
}
