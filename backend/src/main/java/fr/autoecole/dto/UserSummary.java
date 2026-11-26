package fr.autoecole.dto;

import fr.autoecole.model.User;

public class UserSummary {
    public String id;
    public String email;
    public String firstName;
    public String lastName;
    public String phone;

    public static UserSummary from(User u) {
        UserSummary s = new UserSummary();
        s.id = u.getId();
        s.email = u.getEmail();
        s.firstName = u.getFirstName();
        s.lastName = u.getLastName();
        s.phone = u.getPhone();
        return s;
    }

    public String getId() { return id; }
    public String getEmail() { return email; }
    public String getFirstName() { return firstName; }
    public String getLastName() { return lastName; }
    public String getPhone() { return phone; }
}
