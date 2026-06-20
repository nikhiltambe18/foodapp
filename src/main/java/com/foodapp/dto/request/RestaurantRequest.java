package com.foodapp.dto.request;

import jakarta.validation.constraints.NotBlank;
import lombok.*;

import java.util.List;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class RestaurantRequest {
    @NotBlank(message = "Name is required")
    private String name;

    private String description;
    private List<String> cuisineType;
    private String imageUrl;
    private String bannerUrl;

    @NotBlank(message = "Address is required")
    private String address;

    @NotBlank(message = "City is required")
    private String city;

    @NotBlank(message = "Pincode is required")
    private String pincode;

    @NotBlank(message = "Phone is required")
    private String phone;

    private Integer avgDeliveryTime;
    private Double minOrderAmount;
    private Double deliveryFee;
}
