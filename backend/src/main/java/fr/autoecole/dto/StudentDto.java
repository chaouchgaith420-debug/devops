package fr.autoecole.dto;

import fr.autoecole.model.Student;
import fr.autoecole.model.StudentStatus;

import java.time.LocalDateTime;

public class StudentDto {
    public String id;
    public String address;
    public String licenseType;
    public boolean theoryPassed;
    public double drivingHours;
    public double requiredHours;
    public StudentStatus status;
    public LocalDateTime enrolledAt;
    public UserSummary user;

    public static StudentDto from(Student s) {
        StudentDto d = new StudentDto();
        d.id = s.getId();
        d.address = s.getAddress();
        d.licenseType = s.getLicenseType();
        d.theoryPassed = s.isTheoryPassed();
        d.drivingHours = s.getDrivingHours();
        d.requiredHours = s.getRequiredHours();
        d.status = s.getStatus();
        d.enrolledAt = s.getEnrolledAt();
        d.user = s.getUser() != null ? UserSummary.from(s.getUser()) : null;
        return d;
    }

    public String getId() { return id; }
    public String getAddress() { return address; }
    public String getLicenseType() { return licenseType; }
    public boolean isTheoryPassed() { return theoryPassed; }
    public double getDrivingHours() { return drivingHours; }
    public double getRequiredHours() { return requiredHours; }
    public StudentStatus getStatus() { return status; }
    public LocalDateTime getEnrolledAt() { return enrolledAt; }
    public UserSummary getUser() { return user; }
}
