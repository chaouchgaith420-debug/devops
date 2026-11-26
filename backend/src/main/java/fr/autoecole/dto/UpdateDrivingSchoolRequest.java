package fr.autoecole.dto;

import fr.autoecole.model.DrivingSchool;
import fr.autoecole.model.DrivingSchoolStatus;

public class UpdateDrivingSchoolRequest {
    private String name;
    private String city;
    private String address;
    private String phone;
    private String email;
    private String governorate;
    private DrivingSchoolStatus status;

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
}
