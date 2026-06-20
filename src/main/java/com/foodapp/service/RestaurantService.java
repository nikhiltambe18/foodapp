package com.foodapp.service;

import com.foodapp.dto.response.CategoryResponse;
import com.foodapp.dto.response.MenuItemResponse;
import com.foodapp.dto.response.RestaurantResponse;
import com.foodapp.entity.Category;
import com.foodapp.entity.MenuItem;
import com.foodapp.entity.Restaurant;
import com.foodapp.exception.ResourceNotFoundException;
import com.foodapp.repository.CategoryRepository;
import com.foodapp.repository.MenuItemRepository;
import com.foodapp.repository.RestaurantRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class RestaurantService {

    private final RestaurantRepository restaurantRepository;
    private final CategoryRepository categoryRepository;
    private final MenuItemRepository menuItemRepository;

    public Page<RestaurantResponse> getAllRestaurants(String city, Double minRating, Integer maxDeliveryTime, String search, Pageable pageable) {
        return restaurantRepository.findWithFilters(city, minRating, maxDeliveryTime, search, pageable)
                .map(this::mapToRestaurantResponse);
    }

    public RestaurantResponse getRestaurantById(UUID id) {
        Restaurant restaurant = restaurantRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Restaurant not found"));
        return mapToRestaurantResponse(restaurant);
    }

    public List<CategoryResponse> getRestaurantMenu(UUID restaurantId) {
        Restaurant restaurant = restaurantRepository.findById(restaurantId)
                .orElseThrow(() -> new ResourceNotFoundException("Restaurant not found"));
        
        List<Category> categories = categoryRepository.findByRestaurantAndIsActiveTrueOrderByDisplayOrderAsc(restaurant);
        
        return categories.stream().map(category -> {
            List<MenuItem> items = menuItemRepository.findByCategoryAndIsAvailableTrueOrderByDisplayOrderAsc(category);
            return CategoryResponse.builder()
                    .id(category.getId())
                    .name(category.getName())
                    .description(category.getDescription())
                    .menuItems(items.stream().map(this::mapToMenuItemResponse).collect(Collectors.toList()))
                    .build();
        }).collect(Collectors.toList());
    }

    public List<RestaurantResponse> getFeaturedRestaurants() {
        return restaurantRepository.findTop8ByIsActiveTrueOrderByRatingDesc()
                .stream().map(this::mapToRestaurantResponse).collect(Collectors.toList());
    }

    private RestaurantResponse mapToRestaurantResponse(Restaurant restaurant) {
        return RestaurantResponse.builder()
                .id(restaurant.getId())
                .name(restaurant.getName())
                .description(restaurant.getDescription())
                .cuisineType(restaurant.getCuisineType() != null ? java.util.Arrays.asList(restaurant.getCuisineType().split(",")) : java.util.Collections.emptyList())
                .imageUrl(restaurant.getImageUrl())
                .bannerUrl(restaurant.getBannerUrl())
                .address(restaurant.getAddress())
                .city(restaurant.getCity())
                .pincode(restaurant.getPincode())
                .rating(restaurant.getRating())
                .totalRatings(restaurant.getTotalRatings())
                .avgDeliveryTime(restaurant.getAvgDeliveryTime())
                .minOrderAmount(restaurant.getMinOrderAmount())
                .deliveryFee(restaurant.getDeliveryFee())
                .isOpen(restaurant.isOpen())
                .build();
    }

    private MenuItemResponse mapToMenuItemResponse(MenuItem item) {
        return MenuItemResponse.builder()
                .id(item.getId())
                .name(item.getName())
                .description(item.getDescription())
                .price(item.getPrice())
                .imageUrl(item.getImageUrl())
                .isVeg(item.isVeg())
                .isAvailable(item.isAvailable())
                .preparationTime(item.getPreparationTime())
                .rating(item.getRating())
                .build();
    }
}
