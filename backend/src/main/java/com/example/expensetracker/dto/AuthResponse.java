package com.example.expensetracker.dto;

public class AuthResponse {

    private String token;
    private String email;
    private String firstName;
    private String lastName;
    private String role;

    public AuthResponse() {}

    private AuthResponse(Builder b) {
        this.token     = b.token;
        this.email     = b.email;
        this.firstName = b.firstName;
        this.lastName  = b.lastName;
        this.role      = b.role;
    }

    public String getToken()     { return token; }
    public String getEmail()     { return email; }
    public String getFirstName() { return firstName; }
    public String getLastName()  { return lastName; }
    public String getRole()      { return role; }

    public void setToken(String token)         { this.token = token; }
    public void setEmail(String email)         { this.email = email; }
    public void setFirstName(String firstName) { this.firstName = firstName; }
    public void setLastName(String lastName)   { this.lastName = lastName; }
    public void setRole(String role)           { this.role = role; }

    public static Builder builder() { return new Builder(); }

    public static class Builder {
        private String token, email, firstName, lastName, role;

        public Builder token(String v)     { this.token     = v; return this; }
        public Builder email(String v)     { this.email     = v; return this; }
        public Builder firstName(String v) { this.firstName = v; return this; }
        public Builder lastName(String v)  { this.lastName  = v; return this; }
        public Builder role(String v)      { this.role      = v; return this; }
        public AuthResponse build()        { return new AuthResponse(this); }
    }
}
