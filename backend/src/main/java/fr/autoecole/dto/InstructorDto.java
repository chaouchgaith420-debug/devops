package fr.autoecole.dto;

import fr.autoecole.model.Instructor;

public class InstructorDto {
    public String id;
    public String license;
    public String specialties;
    public UserSummary user;

    public static InstructorDto from(Instructor i) {
        InstructorDto d = new InstructorDto();
        d.id = i.getId();
        d.license = i.getLicense();
        d.specialties = i.getSpecialties();
        d.user = i.getUser() != null ? UserSummary.from(i.getUser()) : null;
        return d;
    }

    public String getId() { return id; }
    public String getLicense() { return license; }
    public String getSpecialties() { return specialties; }
    public UserSummary getUser() { return user; }
}
