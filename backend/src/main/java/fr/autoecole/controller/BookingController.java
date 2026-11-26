package fr.autoecole.controller;

import fr.autoecole.dto.CreateBookingRequest;
import fr.autoecole.dto.StatusUpdateRequest;
import fr.autoecole.model.Booking;
import fr.autoecole.model.User;
import fr.autoecole.service.BookingService;
import jakarta.validation.Valid;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/bookings")
public class BookingController {
    private final BookingService bookingService;

    public BookingController(BookingService bookingService) {
        this.bookingService = bookingService;
    }

    @GetMapping
    public List<Booking> list(@AuthenticationPrincipal User user) {
        return bookingService.findForUser(user);
    }

    @PostMapping
    @PreAuthorize("hasAnyRole('STUDENT', 'ADMIN')")
    public Booking create(@Valid @RequestBody CreateBookingRequest req, @AuthenticationPrincipal User user) {
        return bookingService.create(req, user);
    }

    @PatchMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'INSTRUCTOR')")
    public Booking update(@PathVariable String id, @RequestBody StatusUpdateRequest req) {
        return bookingService.updateStatus(id, req.getBookingStatus(), req.getInstructorId());
    }
}
