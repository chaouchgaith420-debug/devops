package fr.autoecole.controller;

import fr.autoecole.dto.CreateDrivingSchoolRequest;
import fr.autoecole.dto.DrivingSchoolDto;
import fr.autoecole.dto.UpdateDrivingSchoolRequest;
import fr.autoecole.model.DrivingSchoolStatus;
import fr.autoecole.service.DrivingSchoolService;
import jakarta.validation.Valid;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/schools")
@PreAuthorize("hasRole('SUPER_ADMIN')")
public class DrivingSchoolController {
    private final DrivingSchoolService drivingSchoolService;

    public DrivingSchoolController(DrivingSchoolService drivingSchoolService) {
        this.drivingSchoolService = drivingSchoolService;
    }

    @GetMapping
    public List<DrivingSchoolDto> list() {
        return drivingSchoolService.findAll();
    }

    @GetMapping("/stats")
    public Map<String, Object> stats() {
        return drivingSchoolService.platformStats();
    }

    @GetMapping("/{id}")
    public DrivingSchoolDto get(@PathVariable String id) {
        return drivingSchoolService.findById(id);
    }

    @PostMapping
    public DrivingSchoolDto create(@Valid @RequestBody CreateDrivingSchoolRequest req) {
        return drivingSchoolService.create(req);
    }

    @PatchMapping("/{id}")
    public DrivingSchoolDto update(@PathVariable String id, @RequestBody UpdateDrivingSchoolRequest req) {
        return drivingSchoolService.update(id, req);
    }

    @PatchMapping("/{id}/suspend")
    public DrivingSchoolDto suspend(@PathVariable String id) {
        return drivingSchoolService.setStatus(id, DrivingSchoolStatus.SUSPENDED);
    }

    @PatchMapping("/{id}/activate")
    public DrivingSchoolDto activate(@PathVariable String id) {
        return drivingSchoolService.setStatus(id, DrivingSchoolStatus.ACTIVE);
    }
}
