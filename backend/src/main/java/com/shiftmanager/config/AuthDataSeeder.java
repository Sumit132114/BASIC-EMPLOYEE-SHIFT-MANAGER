package com.shiftmanager.config;

import com.shiftmanager.entity.Role;
import com.shiftmanager.entity.User;
import com.shiftmanager.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class AuthDataSeeder implements CommandLineRunner {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) throws Exception {
        if (userRepository.findByRole(Role.ADMIN).isEmpty()) {
            User admin = User.builder()
                    .fullName("System Administrator")
                    .email("admin@shiftmanager.com")
                    .password(passwordEncoder.encode("admin123"))
                    .phoneNumber("1234567890")
                    .role(Role.ADMIN)
                    .build();
            userRepository.save(admin);
            System.out.println("Default admin user created: admin@shiftmanager.com / admin123");
        }
    }
}
