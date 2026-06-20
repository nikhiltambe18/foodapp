package com.foodapp.dto.response;

import lombok.*;

import java.time.LocalDateTime;
import java.util.UUID;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ReviewResponse {
    private UUID id;
    private String customerName;
    private Integer rating;
    private Integer foodRating;
    private Integer deliveryRating;
    private String comment;
    private LocalDateTime createdAt;
}
