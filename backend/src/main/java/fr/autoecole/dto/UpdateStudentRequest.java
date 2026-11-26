package fr.autoecole.dto;

import fr.autoecole.model.StudentStatus;

public class UpdateStudentRequest {
    private StudentStatus status;
    private Boolean theoryPassed;
    private Double drivingHours;
    private Double requiredHours;
    private String address;
    private String licenseType;

    public StudentStatus getStatus() { return status; }
    public void setStatus(StudentStatus status) { this.status = status; }
    public Boolean getTheoryPassed() { return theoryPassed; }
    public void setTheoryPassed(Boolean theoryPassed) { this.theoryPassed = theoryPassed; }
    public Double getDrivingHours() { return drivingHours; }
    public void setDrivingHours(Double drivingHours) { this.drivingHours = drivingHours; }
    public Double getRequiredHours() { return requiredHours; }
    public void setRequiredHours(Double requiredHours) { this.requiredHours = requiredHours; }
    public String getAddress() { return address; }
    public void setAddress(String address) { this.address = address; }
    public String getLicenseType() { return licenseType; }
    public void setLicenseType(String licenseType) { this.licenseType = licenseType; }
}
