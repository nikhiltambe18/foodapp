package com.foodapp.dto.response;

import com.foodapp.entity.UserRole;
import java.util.UUID;

public class UserResponse {
    private UUID id;
    private String name;
    private String email;
    private String phone;
    private UserRole role;
    private String profileImageUrl;

    public UserResponse() {}

    public UserResponse(UUID id, String name, String email, String phone, UserRole role, String profileImageUrl) {
        this.id = id;
        this.name = name;
        this.email = email;
        this.phone = phone;
        this.role = role;
        this.profileImageUrl = profileImageUrl;
    }

    public static UserResponseBuilder builder() {
        return new UserResponseBuilder();
    }

    // Getters
    public UUID getId() { return id; }
    public String getName() { return name; }
    public String getEmail() { return email; }
    public String getPhone() { return phone; }
    public UserRole getRole() { return role; }
    public String getProfileImageUrl() { return profileImageUrl; }

    public static class UserResponseBuilder {
        private UUID id;
        private String name;
        private String email;
        private String phone;
        private UserRole role;
        private String profileImageUrl;

        public UserResponseBuilder id(UUID id) { this.id = id; return this; }
        public UserResponseBuilder name(String name) { this.name = name; return this; }
        public UserResponseBuilder email(String email) { this.email = email; return this; }
        public UserResponseBuilder phone(String phone) { this.phone = phone; return this; }
        public UserResponseBuilder role(UserRole role) { this.role = role; return this; }
        public UserResponseBuilder profileImageUrl(String profileImageUrl) { this.profileImageUrl = profileImageUrl; return this; }

        public UserResponse build() {
            return new UserResponse(id, name, email, phone, role, profileImageUrl);
        }
    }
}
