package fr.autoecole.dto;

import fr.autoecole.model.LessonType;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

public class CreateLessonRequest {
    @NotBlank private String studentId;
    @NotBlank private String instructorId;
    private String vehicleId;
    @NotNull private String startTime;
    @NotNull private String endTime;
    private LessonType type = LessonType.CONDUITE;
    private String notes;
    private double hours = 1;

    public String getStudentId() { return studentId; }
    public void setStudentId(String studentId) { this.studentId = studentId; }
    public String getInstructorId() { return instructorId; }
    public void setInstructorId(String instructorId) { this.instructorId = instructorId; }
    public String getVehicleId() { return vehicleId; }
    public void setVehicleId(String vehicleId) { this.vehicleId = vehicleId; }
    public String getStartTime() { return startTime; }
    public void setStartTime(String startTime) { this.startTime = startTime; }
    public String getEndTime() { return endTime; }
    public void setEndTime(String endTime) { this.endTime = endTime; }
    public LessonType getType() { return type; }
    public void setType(LessonType type) { this.type = type; }
    public String getNotes() { return notes; }
    public void setNotes(String notes) { this.notes = notes; }
    public double getHours() { return hours; }
    public void setHours(double hours) { this.hours = hours; }
}
