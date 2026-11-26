package fr.autoecole.dto;

import fr.autoecole.model.BookingStatus;
import fr.autoecole.model.LessonStatus;
import fr.autoecole.model.PaymentStatus;

public class StatusUpdateRequest {
    private LessonStatus status;
    private BookingStatus bookingStatus;
    private PaymentStatus paymentStatus;
    private String notes;
    private String instructorId;
    private Double amount;
    private String method;

    public LessonStatus getStatus() { return status; }
    public void setStatus(LessonStatus status) { this.status = status; }
    public BookingStatus getBookingStatus() { return bookingStatus; }
    public void setBookingStatus(BookingStatus bookingStatus) { this.bookingStatus = bookingStatus; }
    public PaymentStatus getPaymentStatus() { return paymentStatus; }
    public void setPaymentStatus(PaymentStatus paymentStatus) { this.paymentStatus = paymentStatus; }
    public String getNotes() { return notes; }
    public void setNotes(String notes) { this.notes = notes; }
    public String getInstructorId() { return instructorId; }
    public void setInstructorId(String instructorId) { this.instructorId = instructorId; }
    public Double getAmount() { return amount; }
    public void setAmount(Double amount) { this.amount = amount; }
    public String getMethod() { return method; }
    public void setMethod(String method) { this.method = method; }
}
