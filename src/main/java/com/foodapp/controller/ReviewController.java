package com.foodapp.controller;

import com.foodapp.dto.request.ReviewRequest;
import com.foodapp.dto.response.ApiResponse;
import com.foodapp.dto.response.ReviewResponse;
import com.foodapp.entity.Review;
import com.foodapp.service.ReviewService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/reviews")
@RequiredArgsConstructor
public class ReviewController {

    private final ReviewService reviewService;

    @PostMapping
    public ResponseEntity<ApiResponse<ReviewResponse>> createReview(
            Authentication auth, @Valid @RequestBody ReviewRequest request) {
        Review review = reviewService.createReview(auth.getName(), request);
        return ResponseEntity.ok(ApiResponse.success("Review submitted", mapToReviewResponse(review)));
    }

    @GetMapping("/restaurant/{restaurantId}")
    public ResponseEntity<ApiResponse<List<ReviewResponse>>> getRestaurantReviews(@PathVariable UUID restaurantId) {
        List<Review> reviews = reviewService.getRestaurantReviews(restaurantId);
        return ResponseEntity.ok(ApiResponse.success(
                reviews.stream().map(this::mapToReviewResponse).collect(Collectors.toList())
        ));
    }

    @GetMapping("/check/{orderId}")
    public ResponseEntity<ApiResponse<Boolean>> checkReviewStatus(@PathVariable UUID orderId) {
        return ResponseEntity.ok(ApiResponse.success(reviewService.hasReviewed(orderId)));
    }

    private ReviewResponse mapToReviewResponse(Review review) {
        return ReviewResponse.builder()
                .id(review.getId())
                .customerName(review.getCustomer().getName())
                .rating(review.getRating())
                .foodRating(review.getFoodRating())
                .deliveryRating(review.getDeliveryRating())
                .comment(review.getComment())
                .createdAt(review.getCreatedAt())
                .build();
    }
}
