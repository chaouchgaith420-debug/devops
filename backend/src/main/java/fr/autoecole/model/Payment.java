package fr.autoecole.model;

import jakarta.persistence.*;

import java.time.LocalDateTime;

@Entity
@Table(name = "payments")
public class Payment {
    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private String id;

    @ManyToOne
    @JoinColumn(name = "student_id")
    private Student student;

    private double amount;
    private String method = "cash";

    @Enumerated(EnumType.STRING)
    private PaymentStatus status = PaymentStatus.PENDING;

    private LocalDateTime dueDate;
    private LocalDateTime paidAt;
    private String description;
    private LocalDateTime createdAt;

    public Payment() {}

    @PrePersist
    void onCreate() { createdAt = LocalDateTime.now(); }

    public static Builder builder() { return new Builder(); }

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }
    public Student getStudent() { return student; }
    public void setStudent(Student student) { this.student = student; }
    public double getAmount() { return amount; }
    public void setAmount(double amount) { this.amount = amount; }
    public String getMethod() { return method; }
    public void setMethod(String method) { this.method = method; }
    public PaymentStatus getStatus() { return status; }
    public void setStatus(PaymentStatus status) { this.status = status; }
    public LocalDateTime getDueDate() { return dueDate; }
    public void setDueDate(LocalDateTime dueDate) { this.dueDate = dueDate; }
    public LocalDateTime getPaidAt() { return paidAt; }
    public void setPaidAt(LocalDateTime paidAt) { this.paidAt = paidAt; }
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }

    public static class Builder {
        private final Payment p = new Payment();
        public Builder student(Student v) { p.student = v; return this; }
        public Builder amount(double v) { p.amount = v; return this; }
        public Builder method(String v) { p.method = v; return this; }
        public Builder status(PaymentStatus v) { p.status = v; return this; }
        public Builder dueDate(LocalDateTime v) { p.dueDate = v; return this; }
        public Builder paidAt(LocalDateTime v) { p.paidAt = v; return this; }
        public Builder description(String v) { p.description = v; return this; }
        public Payment build() { return p; }
    }
}
