package com.foodapp.repository;

import com.foodapp.entity.Review;
import com.foodapp.entity.Restaurant;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.UUID;

public interface ReviewRepository extends JpaRepository<Review, UUID> {
    List<Review> findByRestaurantIdOrderByCreatedAtDesc(UUID restaurantId);
    boolean existsByOrderId(UUID orderId);
}
