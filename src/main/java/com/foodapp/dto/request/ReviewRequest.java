package com.foodapp.dto.request;

import jakarta.validation.constraints.*;
import lombok.*;

import java.util.UUID;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class ReviewRequest {
    @NotNull(message = "Order ID is required")
    private UUID orderId;

    @Min(1) @Max(5)
    private Integer rating;

    @Min(1) @Max(5)
    private Integer foodRating;

    @Min(1) @Max(5)
    private Integer deliveryRating;

    private String comment;
}
