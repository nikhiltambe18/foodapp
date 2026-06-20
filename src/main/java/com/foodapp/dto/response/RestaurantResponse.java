package com.foodapp.dto.response;

import lombok.*;

import java.util.List;
import java.util.UUID;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class RestaurantResponse {
    private UUID id;
    private String name;
    private String description;
    private List<String> cuisineType;
    private String imageUrl;
    private String bannerUrl;
    private String address;
    private String city;
    private String pincode;
    private Double rating;
    private Integer totalRatings;
    private Integer avgDeliveryTime;
    private Double minOrderAmount;
    private Double deliveryFee;
    private boolean isOpen;
}
