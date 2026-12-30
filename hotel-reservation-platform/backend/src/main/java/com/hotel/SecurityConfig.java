package com.hotel;

import java.util.Map;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.*;
import org.springframework.http.HttpMethod;
import org.springframework.http.HttpStatus;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.provisioning.InMemoryUserDetailsManager;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.HttpStatusEntryPoint;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@Configuration
@RestController
public class SecurityConfig {
    @Bean
    SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
        // No cookies or sessions: every request carries the login, so CSRF protection is not needed
        http.csrf(c -> c.disable())
            .sessionManagement(s -> s.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
            .httpBasic(b -> b.authenticationEntryPoint(new HttpStatusEntryPoint(HttpStatus.UNAUTHORIZED)))
            .authorizeHttpRequests(a -> a
                .requestMatchers("/error", "/api/register").permitAll()
                .requestMatchers("/api/my/**").hasRole("CUSTOMER")
                .requestMatchers(HttpMethod.POST, "/api/reviews").hasRole("CUSTOMER")
                .requestMatchers(HttpMethod.GET, "/api/me", "/api/rooms", "/api/hotels", "/api/reviews").authenticated()
                .requestMatchers(HttpMethod.POST, "/api/hotels").hasRole("ADMIN")
                .requestMatchers(HttpMethod.POST, "/api/rooms/**").hasRole("ADMIN")
                .requestMatchers(HttpMethod.DELETE, "/api/rooms/**").hasRole("ADMIN")
                .anyRequest().hasAnyRole("ADMIN", "RECEPTIONIST"));
        return http.build();
    }

    @Bean
    PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }

    @Bean
    UserDetailsService users(PasswordEncoder encoder, AccountRepository accounts,
                             @Value("${ADMIN_PASSWORD:admin123}") String admin,
                             @Value("${STAFF_PASSWORD:staff123}") String staff) {
        var staffUsers = new InMemoryUserDetailsManager(
            User.withUsername("admin").password(encoder.encode(admin)).roles("ADMIN").build(),
            User.withUsername("reception").password(encoder.encode(staff)).roles("RECEPTIONIST").build());
        return name -> accounts.findById(name)
            .map(a -> User.withUsername(a.username).password(a.password).roles("CUSTOMER").build())
            .orElseGet(() -> staffUsers.loadUserByUsername(name));
    }

    @GetMapping("/api/me")
    Map<String, String> me(Authentication auth) {
        String role = auth.getAuthorities().stream().map(a -> a.getAuthority())
            .filter(a -> a.startsWith("ROLE_")).findFirst().orElseThrow();
        return Map.of("role", role.substring(5));
    }
}
