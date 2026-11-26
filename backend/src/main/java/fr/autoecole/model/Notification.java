package fr.autoecole.model;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.persistence.*;

import java.time.LocalDateTime;

@Entity
@Table(name = "notifications")
public class Notification {
    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private String id;

    @ManyToOne
    @JoinColumn(name = "user_id")
    @JsonIgnoreProperties({"studentProfile", "instructorProfile", "notifications", "password"})
    private User user;

    private String title;
    private String message;
    private String type = "info";
    private boolean read = false;
    private LocalDateTime createdAt;

    public Notification() {}

    @PrePersist
    void onCreate() { createdAt = LocalDateTime.now(); }

    public static Builder builder() { return new Builder(); }

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }
    public User getUser() { return user; }
    public void setUser(User user) { this.user = user; }
    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }
    public String getMessage() { return message; }
    public void setMessage(String message) { this.message = message; }
    public String getType() { return type; }
    public void setType(String type) { this.type = type; }
    public boolean isRead() { return read; }
    public void setRead(boolean read) { this.read = read; }
    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }

    public static class Builder {
        private final Notification n = new Notification();
        public Builder user(User v) { n.user = v; return this; }
        public Builder title(String v) { n.title = v; return this; }
        public Builder message(String v) { n.message = v; return this; }
        public Builder type(String v) { n.type = v; return this; }
        public Notification build() { return n; }
    }
}
