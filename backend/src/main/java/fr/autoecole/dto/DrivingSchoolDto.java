package fr.autoecole.dto;

import fr.autoecole.model.DrivingSchool;
import fr.autoecole.model.DrivingSchoolStatus;

import java.time.LocalDateTime;

public class DrivingSchoolDto {
    public String id;
    public String name;
    public String city;
    public String address;
    public String phone;
    public String email;
    public String governorate;
    public DrivingSchoolStatus status;
    public LocalDateTime createdAt;
    public long adminCount;
    public long studentCount;
    public long instructorCount;

    public static DrivingSchoolDto from(DrivingSchool s) {
        DrivingSchoolDto d = new DrivingSchoolDto();
        d.id = s.getId();
        d.name = s.getName();
        d.city = s.getCity();
        d.address = s.getAddress();
        d.phone = s.getPhone();
        d.email = s.getEmail();
        d.governorate = s.getGovernorate();
        d.status = s.getStatus();
        d.createdAt = s.getCreatedAt();
        return d;
    }

    public String getId() { return id; }
    public String getName() { return name; }
    public String getCity() { return city; }
    public String getAddress() { return address; }
    public String getPhone() { return phone; }
    public String getEmail() { return email; }
    public String getGovernorate() { return governorate; }
    public DrivingSchoolStatus getStatus() { return status; }
    public LocalDateTime getCreatedAt() { return createdAt; }
    public long getAdminCount() { return adminCount; }
    public long getStudentCount() { return studentCount; }
    public long getInstructorCount() { return instructorCount; }
}
