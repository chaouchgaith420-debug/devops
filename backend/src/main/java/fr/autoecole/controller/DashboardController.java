package fr.autoecole.controller;

import fr.autoecole.service.DashboardService;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api")
public class DashboardController {
    private final DashboardService dashboardService;

    public DashboardController(DashboardService dashboardService) {
        this.dashboardService = dashboardService;
    }

    @GetMapping("/dashboard")
    @PreAuthorize("hasRole('ADMIN')")
    public Map<String, Object> dashboard() {
        return dashboardService.getDashboard();
    }

    @GetMapping("/reports")
    @PreAuthorize("hasRole('ADMIN')")
    public Map<String, Object> reports(@RequestParam(defaultValue = "month") String period) {
        return dashboardService.getDashboard();
    }
}
