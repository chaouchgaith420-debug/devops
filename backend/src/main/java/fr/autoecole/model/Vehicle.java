package fr.autoecole.model;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.persistence.*;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "vehicles")
@JsonIgnoreProperties({"lessons"})
public class Vehicle {
    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private String id;

    private String brand;
    private String model;

    @Column(unique = true)
    private String plateNumber;

    @Column(name = "vehicle_year")
    private Integer year;
    private String gearbox = "manual";

    @Enumerated(EnumType.STRING)
    private VehicleStatus status = VehicleStatus.AVAILABLE;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "driving_school_id")
    @JsonIgnoreProperties({"hibernateLazyInitializer", "handler"})
    private DrivingSchool drivingSchool;

    private LocalDateTime createdAt;

    @OneToMany(mappedBy = "vehicle")
    private List<Lesson> lessons = new ArrayList<>();

    public Vehicle() {}

    @PrePersist
    void onCreate() { createdAt = LocalDateTime.now(); }

    public static Builder builder() { return new Builder(); }

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }
    public String getBrand() { return brand; }
    public void setBrand(String brand) { this.brand = brand; }
    public String getModel() { return model; }
    public void setModel(String model) { this.model = model; }
    public String getPlateNumber() { return plateNumber; }
    public void setPlateNumber(String plateNumber) { this.plateNumber = plateNumber; }
    public Integer getYear() { return year; }
    public void setYear(Integer year) { this.year = year; }
    public String getGearbox() { return gearbox; }
    public void setGearbox(String gearbox) { this.gearbox = gearbox; }
    public VehicleStatus getStatus() { return status; }
    public void setStatus(VehicleStatus status) { this.status = status; }
    public DrivingSchool getDrivingSchool() { return drivingSchool; }
    public void setDrivingSchool(DrivingSchool drivingSchool) { this.drivingSchool = drivingSchool; }
    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
    public List<Lesson> getLessons() { return lessons; }
    public void setLessons(List<Lesson> lessons) { this.lessons = lessons; }

    public static class Builder {
        private final Vehicle v = new Vehicle();
        public Builder brand(String x) { v.brand = x; return this; }
        public Builder model(String x) { v.model = x; return this; }
        public Builder plateNumber(String x) { v.plateNumber = x; return this; }
        public Builder year(Integer x) { v.year = x; return this; }
        public Builder gearbox(String x) { v.gearbox = x; return this; }
        public Builder status(VehicleStatus x) { v.status = x; return this; }
        public Builder drivingSchool(DrivingSchool x) { v.drivingSchool = x; return this; }
        public Vehicle build() { return v; }
    }
}
