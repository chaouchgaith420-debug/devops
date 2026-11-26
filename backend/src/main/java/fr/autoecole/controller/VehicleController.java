package fr.autoecole.controller;

import fr.autoecole.dto.CreateVehicleRequest;
import fr.autoecole.model.User;
import fr.autoecole.model.Vehicle;
import fr.autoecole.repository.VehicleRepository;
import jakarta.validation.Valid;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/vehicles")
public class VehicleController {
    private final VehicleRepository vehicleRepository;

    public VehicleController(VehicleRepository vehicleRepository) {
        this.vehicleRepository = vehicleRepository;
    }

    @GetMapping
    public List<Vehicle> list() {
        return vehicleRepository.findAll();
    }

    @GetMapping("/{id}")
    public Vehicle get(@PathVariable String id) {
        return vehicleRepository.findById(id).orElseThrow();
    }

    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    public Vehicle create(@Valid @RequestBody CreateVehicleRequest req, @AuthenticationPrincipal User user) {
        return vehicleRepository.save(Vehicle.builder()
                .brand(req.getBrand()).model(req.getModel()).plateNumber(req.getPlateNumber())
                .year(req.getYear()).gearbox(req.getGearbox()).status(req.getStatus())
                .drivingSchool(user.getDrivingSchool()).build());
    }

    @PatchMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public Vehicle update(@PathVariable String id, @RequestBody CreateVehicleRequest req) {
        Vehicle v = vehicleRepository.findById(id).orElseThrow();
        if (req.getBrand() != null) v.setBrand(req.getBrand());
        if (req.getModel() != null) v.setModel(req.getModel());
        if (req.getPlateNumber() != null) v.setPlateNumber(req.getPlateNumber());
        if (req.getYear() != null) v.setYear(req.getYear());
        if (req.getGearbox() != null) v.setGearbox(req.getGearbox());
        if (req.getStatus() != null) v.setStatus(req.getStatus());
        return vehicleRepository.save(v);
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public void delete(@PathVariable String id) {
        vehicleRepository.deleteById(id);
    }
}
