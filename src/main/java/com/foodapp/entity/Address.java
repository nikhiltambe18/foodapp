package com.foodapp.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import org.hibernate.annotations.CreationTimestamp;

import java.time.LocalDateTime;
import java.util.UUID;

@Entity
@Table(name = "addresses")
public class Address {
    @Id
    @GeneratedValue
    @org.hibernate.annotations.UuidGenerator
    private UUID id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id")
    private User user;

    @Enumerated(EnumType.STRING)
    private AddressLabel label;

    @NotBlank
    private String street;

    @NotBlank
    private String city;

    @NotBlank
    private String state;

    @NotBlank
    private String pincode;

    private String landmark;

    private Double latitude;
    private Double longitude;

    private boolean isDefault = false;

    @CreationTimestamp
    private LocalDateTime createdAt;

    public Address() {}

    public Address(UUID id, User user, AddressLabel label, String street, String city, String state, String pincode, String landmark, Double latitude, Double longitude, boolean isDefault) {
        this.id = id;
        this.user = user;
        this.label = label;
        this.street = street;
        this.city = city;
        this.state = state;
        this.pincode = pincode;
        this.landmark = landmark;
        this.latitude = latitude;
        this.longitude = longitude;
        this.isDefault = isDefault;
    }

    public static AddressBuilder builder() {
        return new AddressBuilder();
    }

    // Getters and Setters
    public UUID getId() { return id; }
    public void setId(UUID id) { this.id = id; }
    public User getUser() { return user; }
    public void setUser(User user) { this.user = user; }
    public AddressLabel getLabel() { return label; }
    public void setLabel(AddressLabel label) { this.label = label; }
    public String getStreet() { return street; }
    public void setStreet(String street) { this.street = street; }
    public String getCity() { return city; }
    public void setCity(String city) { this.city = city; }
    public String getState() { return state; }
    public void setState(String state) { this.state = state; }
    public String getPincode() { return pincode; }
    public void setPincode(String pincode) { this.pincode = pincode; }
    public String getLandmark() { return landmark; }
    public void setLandmark(String landmark) { this.landmark = landmark; }
    public Double getLatitude() { return latitude; }
    public void setLatitude(Double latitude) { this.latitude = latitude; }
    public Double getLongitude() { return longitude; }
    public void setLongitude(Double longitude) { this.longitude = longitude; }
    public boolean isDefault() { return isDefault; }
    public void setDefault(boolean aDefault) { isDefault = aDefault; }
    public LocalDateTime getCreatedAt() { return createdAt; }

    public static class AddressBuilder {
        private UUID id;
        private User user;
        private AddressLabel label;
        private String street;
        private String city;
        private String state;
        private String pincode;
        private String landmark;
        private Double latitude;
        private Double longitude;
        private boolean isDefault = false;

        public AddressBuilder id(UUID id) { this.id = id; return this; }
        public AddressBuilder user(User user) { this.user = user; return this; }
        public AddressBuilder label(AddressLabel label) { this.label = label; return this; }
        public AddressBuilder street(String street) { this.street = street; return this; }
        public AddressBuilder city(String city) { this.city = city; return this; }
        public AddressBuilder state(String state) { this.state = state; return this; }
        public AddressBuilder pincode(String pincode) { this.pincode = pincode; return this; }
        public AddressBuilder landmark(String landmark) { this.landmark = landmark; return this; }
        public AddressBuilder latitude(Double latitude) { this.latitude = latitude; return this; }
        public AddressBuilder longitude(Double longitude) { this.longitude = longitude; return this; }
        public AddressBuilder isDefault(boolean isDefault) { this.isDefault = isDefault; return this; }

        public Address build() {
            return new Address(id, user, label, street, city, state, pincode, landmark, latitude, longitude, isDefault);
        }
    }
}
