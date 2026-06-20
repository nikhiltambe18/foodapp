package com.foodapp.dto.response;

import com.foodapp.entity.AddressLabel;
import java.util.UUID;

public class AddressResponse {
    private UUID id;
    private AddressLabel label;
    private String street;
    private String city;
    private String state;
    private String pincode;
    private String landmark;
    private Double latitude;
    private Double longitude;
    private boolean isDefault;

    public AddressResponse() {}

    public AddressResponse(UUID id, AddressLabel label, String street, String city, String state, String pincode, String landmark, Double latitude, Double longitude, boolean isDefault) {
        this.id = id;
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

    public static AddressResponseBuilder builder() {
        return new AddressResponseBuilder();
    }

    // Getters and Setters
    public UUID getId() { return id; }
    public void setId(UUID id) { this.id = id; }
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

    public static class AddressResponseBuilder {
        private UUID id;
        private AddressLabel label;
        private String street;
        private String city;
        private String state;
        private String pincode;
        private String landmark;
        private Double latitude;
        private Double longitude;
        private boolean isDefault;

        public AddressResponseBuilder id(UUID id) { this.id = id; return this; }
        public AddressResponseBuilder label(AddressLabel label) { this.label = label; return this; }
        public AddressResponseBuilder street(String street) { this.street = street; return this; }
        public AddressResponseBuilder city(String city) { this.city = city; return this; }
        public AddressResponseBuilder state(String state) { this.state = state; return this; }
        public AddressResponseBuilder pincode(String pincode) { this.pincode = pincode; return this; }
        public AddressResponseBuilder landmark(String landmark) { this.landmark = landmark; return this; }
        public AddressResponseBuilder latitude(Double latitude) { this.latitude = latitude; return this; }
        public AddressResponseBuilder longitude(Double longitude) { this.longitude = longitude; return this; }
        public AddressResponseBuilder isDefault(boolean isDefault) { this.isDefault = isDefault; return this; }

        public AddressResponse build() {
            return new AddressResponse(id, label, street, city, state, pincode, landmark, latitude, longitude, isDefault);
        }
    }
}
