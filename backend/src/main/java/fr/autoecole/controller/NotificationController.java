package fr.autoecole.controller;

import fr.autoecole.model.Notification;
import fr.autoecole.model.User;
import fr.autoecole.repository.NotificationRepository;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/notifications")
public class NotificationController {
    private final NotificationRepository notificationRepository;

    public NotificationController(NotificationRepository notificationRepository) {
        this.notificationRepository = notificationRepository;
    }

    @GetMapping
    public List<Notification> list(@AuthenticationPrincipal User user) {
        return notificationRepository.findByUserIdOrderByCreatedAtDesc(user.getId())
                .stream().limit(50).toList();
    }

    @GetMapping("/unread-count")
    public Map<String, Long> unreadCount(@AuthenticationPrincipal User user) {
        return Map.of("count", notificationRepository.countByUserIdAndReadFalse(user.getId()));
    }

    @PatchMapping("/{id}/read")
    public Map<String, Boolean> markRead(@PathVariable String id, @AuthenticationPrincipal User user) {
        notificationRepository.findById(id).ifPresent(n -> {
            if (n.getUser().getId().equals(user.getId())) {
                n.setRead(true);
                notificationRepository.save(n);
            }
        });
        return Map.of("success", true);
    }

    @PatchMapping("/read-all")
    public Map<String, Boolean> markAllRead(@AuthenticationPrincipal User user) {
        notificationRepository.findByUserIdOrderByCreatedAtDesc(user.getId()).forEach(n -> {
            n.setRead(true);
            notificationRepository.save(n);
        });
        return Map.of("success", true);
    }
}
