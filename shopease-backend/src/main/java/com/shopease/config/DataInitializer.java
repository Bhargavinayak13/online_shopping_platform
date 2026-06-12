package com.shopease.config;

import com.shopease.entity.Role;
import com.shopease.entity.User;
import com.shopease.repository.RoleRepository;
import com.shopease.repository.UserRepository;
import com.shopease.service.CatalogSeedService;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class DataInitializer implements CommandLineRunner {

    private final RoleRepository roleRepository;
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final CatalogSeedService catalogSeedService;

    @Override
    public void run(String... args) {
        seedRoles();
        seedAdminUser();
        catalogSeedService.seedCatalog();
    }

    private void seedRoles() {
        if (roleRepository.count() == 0) {
            roleRepository.save(Role.builder().name("ROLE_USER").build());
            roleRepository.save(Role.builder().name("ROLE_ADMIN").build());
        }
    }

    private void seedAdminUser() {
        if (!userRepository.existsByEmail("admin@shopease.com")) {
            Role adminRole = roleRepository.findByName("ROLE_ADMIN").orElseThrow();
            userRepository.save(User.builder()
                    .firstName("Admin")
                    .lastName("User")
                    .email("admin@shopease.com")
                    .phone("9876543210")
                    .password(passwordEncoder.encode("Admin@123"))
                    .role(adminRole)
                    .isActive(true)
                    .build());
        }
    }
}
