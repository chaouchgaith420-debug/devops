package fr.autoecole.dto;

import fr.autoecole.model.DrivingSchool;
import fr.autoecole.model.DrivingSchoolStatus;

public class DrivingSchoolSummary {
    public String id;
    public String name;
    public String city;
    public DrivingSchoolStatus status;

    public static DrivingSchoolSummary from(DrivingSchool s) {
        DrivingSchoolSummary d = new DrivingSchoolSummary();
        d.id = s.getId();
        d.name = s.getName();
        d.city = s.getCity();
        d.status = s.getStatus();
        return d;
    }

    public String getId() { return id; }
    public String getName() { return name; }
    public String getCity() { return city; }
    public DrivingSchoolStatus getStatus() { return status; }
}
