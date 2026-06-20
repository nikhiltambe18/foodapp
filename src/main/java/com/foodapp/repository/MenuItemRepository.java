package com.foodapp.repository;

import com.foodapp.entity.Category;
import com.foodapp.entity.MenuItem;
import com.foodapp.entity.Restaurant;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.UUID;

public interface MenuItemRepository extends JpaRepository<MenuItem, UUID> {
    List<MenuItem> findByCategoryAndIsAvailableTrueOrderByDisplayOrderAsc(Category category);
    List<MenuItem> findByRestaurantAndIsAvailableTrue(Restaurant restaurant);
}
