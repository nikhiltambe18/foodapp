package com.foodapp.repository;

import com.foodapp.entity.Restaurant;
import com.foodapp.entity.User;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.UUID;

public interface RestaurantRepository extends JpaRepository<Restaurant, UUID> {
    Page<Restaurant> findByCityAndIsActiveTrue(String city, Pageable pageable);
    
    @Query("SELECT r FROM Restaurant r WHERE r.isActive = true AND " +
           "(:city IS NULL OR r.city = :city) AND " +
           "(:minRating IS NULL OR r.rating >= :minRating) AND " +
           "(:maxDeliveryTime IS NULL OR r.avgDeliveryTime <= :maxDeliveryTime) AND " +
           "(:search IS NULL OR LOWER(r.name) LIKE LOWER(CONCAT('%', :search, '%')) OR LOWER(r.cuisineType) LIKE LOWER(CONCAT('%', :search, '%')))")
    Page<Restaurant> findWithFilters(@Param("city") String city,
                                     @Param("minRating") Double minRating,
                                     @Param("maxDeliveryTime") Integer maxDeliveryTime,
                                     @Param("search") String search,
                                     Pageable pageable);

    List<Restaurant> findByOwner(User owner);
    List<Restaurant> findTop8ByIsActiveTrueOrderByRatingDesc();
}
