package fr.autoecole.dto;

import fr.autoecole.model.VehicleStatus;
import jakarta.validation.constraints.NotBlank;

public class CreateVehicleRequest {
    @NotBlank private String brand;
    @NotBlank private String model;
    @NotBlank private String plateNumber;
    private Integer year;
    private String gearbox = "manual";
    private VehicleStatus status;

    public String getBrand() { return brand; }
    public void setBrand(String brand) { this.brand = brand; }
    public String getModel() { return model; }
    public void setModel(String model) { this.model = model; }
    public String getPlateNumber() { return plateNumber; }
    public void setPlateNumber(String plateNumber) { this.plateNumber = plateNumber; }
    public Integer getYear() { return year; }
    public void setYear(Integer year) { this.year = year; }
    public String getGearbox() { return gearbox; }
    public void setGearbox(String gearbox) { this.gearbox = gearbox; }
    public VehicleStatus getStatus() { return status; }
    public void setStatus(VehicleStatus status) { this.status = status; }
}
