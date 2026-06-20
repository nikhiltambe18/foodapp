package com.foodapp.repository;

import com.foodapp.entity.Category;
import com.foodapp.entity.Restaurant;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.UUID;

public interface CategoryRepository extends JpaRepository<Category, UUID> {
    List<Category> findByRestaurantAndIsActiveTrueOrderByDisplayOrderAsc(Restaurant restaurant);
    List<Category> findByRestaurantId(UUID restaurantId);
}
