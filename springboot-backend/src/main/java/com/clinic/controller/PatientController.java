package com.clinic.controller;

import com.clinic.model.Patient;
import org.springframework.web.bind.annotation.*;
import java.util.ArrayList;
import java.util.List;

@RestController
@RequestMapping("/api/patients")
@CrossOrigin(origins = "http://localhost:4200")
public class PatientController {

    private final List<Patient> mockDb = new ArrayList<>();

    @GetMapping
    public List<Patient> getAllPatients() {
        return mockDb;
    }

    @PostMapping
    public Patient createPatient(@RequestBody Patient patient) {
        mockDb.add(patient);
        return patient;
    }
}
// Note : En production réelle, vous injecteriez un PatientRepository lié à la base SQLite.
