package com.foodapp.controller;

import com.foodapp.dto.response.ApiResponse;
import com.foodapp.dto.response.CategoryResponse;
import com.foodapp.dto.response.RestaurantResponse;
import com.foodapp.service.RestaurantService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/restaurants")
@RequiredArgsConstructor
public class RestaurantController {

    private final RestaurantService restaurantService;

    @GetMapping
    public ResponseEntity<ApiResponse<Page<RestaurantResponse>>> getAllRestaurants(
            @RequestParam(required = false) String city,
            @RequestParam(required = false) Double minRating,
            @RequestParam(required = false) Integer maxDeliveryTime,
            @RequestParam(required = false) String search,
            Pageable pageable) {
        return ResponseEntity.ok(ApiResponse.success(
                restaurantService.getAllRestaurants(city, minRating, maxDeliveryTime, search, pageable)));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<RestaurantResponse>> getRestaurantById(@PathVariable UUID id) {
        return ResponseEntity.ok(ApiResponse.success(restaurantService.getRestaurantById(id)));
    }

    @GetMapping("/{id}/menu")
    public ResponseEntity<ApiResponse<List<CategoryResponse>>> getRestaurantMenu(@PathVariable UUID id) {
        return ResponseEntity.ok(ApiResponse.success(restaurantService.getRestaurantMenu(id)));
    }

    @GetMapping("/featured")
    public ResponseEntity<ApiResponse<List<RestaurantResponse>>> getFeaturedRestaurants() {
        return ResponseEntity.ok(ApiResponse.success(restaurantService.getFeaturedRestaurants()));
    }
}
