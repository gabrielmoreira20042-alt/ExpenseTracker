package com.example.expensetracker.entity;

import jakarta.persistence.*;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;

import java.time.LocalDateTime;
import java.util.Collection;
import java.util.List;

@Entity
@Table(name = "users")
public class User implements UserDetails {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "first_name", nullable = false, length = 100)
    private String firstName;

    @Column(name = "last_name", nullable = false, length = 100)
    private String lastName;

    @Column(nullable = false, unique = true, length = 255)
    private String email;

    @Column(nullable = false, length = 255)
    private String password;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    private Role role;

    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt;

    public User() {}

    private User(Builder b) {
        this.firstName = b.firstName;
        this.lastName  = b.lastName;
        this.email     = b.email;
        this.password  = b.password;
        this.role      = b.role;
    }

    @PrePersist
    protected void onCreate() {
        this.createdAt = LocalDateTime.now();
    }

    // Getters
    public Long getId()                  { return id; }
    public String getFirstName()         { return firstName; }
    public String getLastName()          { return lastName; }
    public String getEmail()             { return email; }
    public Role getRole()                { return role; }
    public LocalDateTime getCreatedAt()  { return createdAt; }

    // Setters
    public void setId(Long id)                         { this.id = id; }
    public void setFirstName(String firstName)         { this.firstName = firstName; }
    public void setLastName(String lastName)           { this.lastName = lastName; }
    public void setEmail(String email)                 { this.email = email; }
    public void setPassword(String password)           { this.password = password; }
    public void setRole(Role role)                     { this.role = role; }
    public void setCreatedAt(LocalDateTime createdAt)  { this.createdAt = createdAt; }

    // UserDetails
    @Override public String getPassword()     { return password; }
    @Override public String getUsername()     { return email; }
    @Override public boolean isAccountNonExpired()     { return true; }
    @Override public boolean isAccountNonLocked()      { return true; }
    @Override public boolean isCredentialsNonExpired() { return true; }
    @Override public boolean isEnabled()               { return true; }

    @Override
    public Collection<? extends GrantedAuthority> getAuthorities() {
        return List.of(new SimpleGrantedAuthority("ROLE_" + role.name()));
    }

    // Builder
    public static Builder builder() { return new Builder(); }

    public static class Builder {
        private String firstName, lastName, email, password;
        private Role role;

        public Builder firstName(String v)  { this.firstName = v; return this; }
        public Builder lastName(String v)   { this.lastName  = v; return this; }
        public Builder email(String v)      { this.email     = v; return this; }
        public Builder password(String v)   { this.password  = v; return this; }
        public Builder role(Role v)         { this.role      = v; return this; }
        public User build()                 { return new User(this); }
    }
}
