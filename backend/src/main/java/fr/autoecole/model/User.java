package fr.autoecole.model;

import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.persistence.*;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "users")
public class User {
    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private String id;

    @Column(unique = true, nullable = false)
    private String email;

    @Column(nullable = false)
    @JsonIgnore
    private String password;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private Role role;

    private String firstName;
    private String lastName;
    private String phone;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "driving_school_id")
    @JsonIgnoreProperties({"hibernateLazyInitializer", "handler"})
    private DrivingSchool drivingSchool;

    @OneToOne(mappedBy = "user", cascade = CascadeType.ALL)
    private Student studentProfile;

    @OneToOne(mappedBy = "user", cascade = CascadeType.ALL)
    private Instructor instructorProfile;

    @OneToMany(mappedBy = "user", cascade = CascadeType.ALL)
    @JsonIgnore
    private List<Notification> notifications = new ArrayList<>();

    private LocalDateTime createdAt;

    public User() {}

    @PrePersist
    void onCreate() { createdAt = LocalDateTime.now(); }

    public static Builder builder() { return new Builder(); }

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }
    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }
    public String getPassword() { return password; }
    public void setPassword(String password) { this.password = password; }
    public Role getRole() { return role; }
    public void setRole(Role role) { this.role = role; }
    public String getFirstName() { return firstName; }
    public void setFirstName(String firstName) { this.firstName = firstName; }
    public String getLastName() { return lastName; }
    public void setLastName(String lastName) { this.lastName = lastName; }
    public String getPhone() { return phone; }
    public void setPhone(String phone) { this.phone = phone; }
    public DrivingSchool getDrivingSchool() { return drivingSchool; }
    public void setDrivingSchool(DrivingSchool drivingSchool) { this.drivingSchool = drivingSchool; }
    public Student getStudentProfile() { return studentProfile; }
    public void setStudentProfile(Student studentProfile) { this.studentProfile = studentProfile; }
    public Instructor getInstructorProfile() { return instructorProfile; }
    public void setInstructorProfile(Instructor instructorProfile) { this.instructorProfile = instructorProfile; }
    public List<Notification> getNotifications() { return notifications; }
    public void setNotifications(List<Notification> notifications) { this.notifications = notifications; }
    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }

    public static class Builder {
        private final User u = new User();
        public Builder email(String v) { u.email = v; return this; }
        public Builder password(String v) { u.password = v; return this; }
        public Builder role(Role v) { u.role = v; return this; }
        public Builder firstName(String v) { u.firstName = v; return this; }
        public Builder lastName(String v) { u.lastName = v; return this; }
        public Builder phone(String v) { u.phone = v; return this; }
        public Builder drivingSchool(DrivingSchool v) { u.drivingSchool = v; return this; }
        public Builder studentProfile(Student v) { u.studentProfile = v; return this; }
        public Builder instructorProfile(Instructor v) { u.instructorProfile = v; return this; }
        public User build() { return u; }
    }
}
