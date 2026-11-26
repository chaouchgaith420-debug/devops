package fr.autoecole.model;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.persistence.*;

import java.time.LocalDateTime;

@Entity
@Table(name = "driving_schools")
@JsonIgnoreProperties({"hibernateLazyInitializer", "handler"})
public class DrivingSchool {
    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private String id;

    @Column(nullable = false)
    private String name;

    private String city;
    private String address;
    private String phone;
    private String email;
    private String governorate;

    @Enumerated(EnumType.STRING)
    private DrivingSchoolStatus status = DrivingSchoolStatus.ACTIVE;

    private LocalDateTime createdAt;

    public DrivingSchool() {}

    @PrePersist
    void onCreate() { createdAt = LocalDateTime.now(); }

    public static Builder builder() { return new Builder(); }

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public String getCity() { return city; }
    public void setCity(String city) { this.city = city; }
    public String getAddress() { return address; }
    public void setAddress(String address) { this.address = address; }
    public String getPhone() { return phone; }
    public void setPhone(String phone) { this.phone = phone; }
    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }
    public String getGovernorate() { return governorate; }
    public void setGovernorate(String governorate) { this.governorate = governorate; }
    public DrivingSchoolStatus getStatus() { return status; }
    public void setStatus(DrivingSchoolStatus status) { this.status = status; }
    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }

    public static class Builder {
        private final DrivingSchool s = new DrivingSchool();
        public Builder name(String v) { s.name = v; return this; }
        public Builder city(String v) { s.city = v; return this; }
        public Builder address(String v) { s.address = v; return this; }
        public Builder phone(String v) { s.phone = v; return this; }
        public Builder email(String v) { s.email = v; return this; }
        public Builder governorate(String v) { s.governorate = v; return this; }
        public Builder status(DrivingSchoolStatus v) { s.status = v; return this; }
        public DrivingSchool build() { return s; }
    }
}
