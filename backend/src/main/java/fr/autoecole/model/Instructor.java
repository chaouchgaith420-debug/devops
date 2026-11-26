package fr.autoecole.model;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.persistence.*;

import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "instructors")
@JsonIgnoreProperties({"lessons", "bookings"})
public class Instructor {
    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private String id;

    @OneToOne
    @JoinColumn(name = "user_id", unique = true)
    @JsonIgnoreProperties({"studentProfile", "instructorProfile", "notifications", "password"})
    private User user;

    private String license;
    private String specialties;

    @OneToMany(mappedBy = "instructor")
    private List<Lesson> lessons = new ArrayList<>();

    @OneToMany(mappedBy = "instructor")
    private List<Booking> bookings = new ArrayList<>();

    public Instructor() {}

    public static Builder builder() { return new Builder(); }

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }
    public User getUser() { return user; }
    public void setUser(User user) { this.user = user; }
    public String getLicense() { return license; }
    public void setLicense(String license) { this.license = license; }
    public String getSpecialties() { return specialties; }
    public void setSpecialties(String specialties) { this.specialties = specialties; }
    public List<Lesson> getLessons() { return lessons; }
    public void setLessons(List<Lesson> lessons) { this.lessons = lessons; }
    public List<Booking> getBookings() { return bookings; }
    public void setBookings(List<Booking> bookings) { this.bookings = bookings; }

    public static class Builder {
        private final Instructor i = new Instructor();
        public Builder user(User v) { i.user = v; return this; }
        public Builder license(String v) { i.license = v; return this; }
        public Builder specialties(String v) { i.specialties = v; return this; }
        public Instructor build() { return i; }
    }
}
