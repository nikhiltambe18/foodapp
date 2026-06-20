package com.foodapp.service;

import com.foodapp.dto.request.ReviewRequest;
import com.foodapp.entity.Order;
import com.foodapp.entity.Restaurant;
import com.foodapp.entity.Review;
import com.foodapp.exception.ResourceNotFoundException;
import com.foodapp.repository.OrderRepository;
import com.foodapp.repository.RestaurantRepository;
import com.foodapp.repository.ReviewRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class ReviewService {

    private final ReviewRepository reviewRepository;
    private final OrderRepository orderRepository;
    private final RestaurantRepository restaurantRepository;

    @Transactional
    public Review createReview(String email, ReviewRequest request) {
        Order order = orderRepository.findById(request.getOrderId())
                .orElseThrow(() -> new ResourceNotFoundException("Order not found"));

        if (!order.getCustomer().getEmail().equals(email)) {
            throw new RuntimeException("Unauthorized");
        }

        if (reviewRepository.existsByOrderId(request.getOrderId())) {
            throw new RuntimeException("Order already reviewed");
        }

        Review review = Review.builder()
                .order(order)
                .customer(order.getCustomer())
                .restaurant(order.getRestaurant())
                .rating(request.getRating())
                .foodRating(request.getFoodRating())
                .deliveryRating(request.getDeliveryRating())
                .comment(request.getComment())
                .build();

        Review savedReview = reviewRepository.save(review);

        // Update restaurant average rating
        updateRestaurantRating(order.getRestaurant());

        return savedReview;
    }

    public List<Review> getRestaurantReviews(UUID restaurantId) {
        return reviewRepository.findByRestaurantIdOrderByCreatedAtDesc(restaurantId);
    }

    public boolean hasReviewed(UUID orderId) {
        return reviewRepository.existsByOrderId(orderId);
    }

    private void updateRestaurantRating(Restaurant restaurant) {
        List<Review> reviews = reviewRepository.findByRestaurantIdOrderByCreatedAtDesc(restaurant.getId());
        if (!reviews.isEmpty()) {
            double avg = reviews.stream().mapToInt(Review::getRating).average().orElse(0.0);
            restaurant.setRating(avg);
            restaurant.setTotalRatings(reviews.size());
            restaurantRepository.save(restaurant);
        }
    }
}
