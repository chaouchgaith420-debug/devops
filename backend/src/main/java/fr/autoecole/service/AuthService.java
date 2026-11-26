package fr.autoecole.service;

import fr.autoecole.dto.*;
import fr.autoecole.model.*;
import fr.autoecole.repository.*;
import fr.autoecole.security.JwtUtil;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AuthService {
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtUtil jwtUtil;

    public AuthService(UserRepository userRepository, PasswordEncoder passwordEncoder, JwtUtil jwtUtil) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtUtil = jwtUtil;
    }

    public LoginResponse login(LoginRequest req) {
        User user = userRepository.findByEmail(req.getEmail())
                .orElseThrow(() -> new RuntimeException("Email ou mot de passe incorrect"));
        if (!passwordEncoder.matches(req.getPassword(), user.getPassword())) {
            throw new RuntimeException("Email ou mot de passe incorrect");
        }
        if (user.getRole() != Role.SUPER_ADMIN
                && user.getDrivingSchool() != null
                && user.getDrivingSchool().getStatus() == DrivingSchoolStatus.SUSPENDED) {
            throw new RuntimeException("Cette auto-ecole est suspendue. Contactez Permi+.");
        }
        String token = jwtUtil.generateToken(user.getId(), user.getEmail(), user.getRole().name());
        return new LoginResponse(token, UserDto.from(user));
    }

    public UserDto getCurrentUser(User user) {
        return UserDto.from(userRepository.findById(user.getId()).orElseThrow());
    }
}
