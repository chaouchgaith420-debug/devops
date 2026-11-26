package fr.autoecole.dto;

import fr.autoecole.model.*;

public class UserDto {
    public String id;
    public String email;
    public Role role;
    public String firstName;
    public String lastName;
    public String phone;
    public StudentDto studentProfile;
    public InstructorDto instructorProfile;
    public DrivingSchoolSummary drivingSchool;

    public static UserDto from(User u) {
        UserDto d = new UserDto();
        d.id = u.getId();
        d.email = u.getEmail();
        d.role = u.getRole();
        d.firstName = u.getFirstName();
        d.lastName = u.getLastName();
        d.phone = u.getPhone();
        d.studentProfile = u.getStudentProfile() != null ? StudentDto.from(u.getStudentProfile()) : null;
        d.instructorProfile = u.getInstructorProfile() != null ? InstructorDto.from(u.getInstructorProfile()) : null;
        d.drivingSchool = u.getDrivingSchool() != null ? DrivingSchoolSummary.from(u.getDrivingSchool()) : null;
        return d;
    }

    public String getId() { return id; }
    public String getEmail() { return email; }
    public Role getRole() { return role; }
    public String getFirstName() { return firstName; }
    public String getLastName() { return lastName; }
    public String getPhone() { return phone; }
    public StudentDto getStudentProfile() { return studentProfile; }
    public InstructorDto getInstructorProfile() { return instructorProfile; }
    public DrivingSchoolSummary getDrivingSchool() { return drivingSchool; }
}
