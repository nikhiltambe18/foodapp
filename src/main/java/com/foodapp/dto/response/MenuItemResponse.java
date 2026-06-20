package com.foodapp.dto.response;

import lombok.*;

import java.util.UUID;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class MenuItemResponse {
    private UUID id;
    private String name;
    private String description;
    private Double price;
    private String imageUrl;
    private boolean isVeg;
    private boolean isAvailable;
    private Integer preparationTime;
    private Double rating;
}
