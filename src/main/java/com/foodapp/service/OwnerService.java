package com.foodapp.service;

import com.foodapp.dto.request.CategoryRequest;
import com.foodapp.dto.request.MenuItemRequest;
import com.foodapp.dto.request.RestaurantRequest;
import com.foodapp.entity.*;
import com.foodapp.exception.ResourceNotFoundException;
import com.foodapp.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class OwnerService {

    private final RestaurantRepository restaurantRepository;
    private final CategoryRepository categoryRepository;
    private final MenuItemRepository menuItemRepository;
    private final OrderRepository orderRepository;
    private final UserRepository userRepository;

    @Transactional
    public Restaurant createRestaurant(String email, RestaurantRequest request) {
        User owner = userRepository.findByEmail(email).orElseThrow();
        
        Restaurant restaurant = Restaurant.builder()
                .owner(owner)
                .name(request.getName())
                .description(request.getDescription())
                .cuisineType(request.getCuisineType() != null ? String.join(",", request.getCuisineType()) : "")
                .imageUrl(request.getImageUrl())
                .bannerUrl(request.getBannerUrl())
                .address(request.getAddress())
                .city(request.getCity())
                .pincode(request.getPincode())
                .phone(request.getPhone())
                .avgDeliveryTime(request.getAvgDeliveryTime())
                .minOrderAmount(request.getMinOrderAmount())
                .deliveryFee(request.getDeliveryFee())
                .build();

        return restaurantRepository.save(restaurant);
    }

    @Transactional
    public Category addCategory(UUID restaurantId, CategoryRequest request) {
        Restaurant restaurant = restaurantRepository.findById(restaurantId).orElseThrow();
        Category category = Category.builder()
                .restaurant(restaurant)
                .name(request.getName())
                .description(request.getDescription())
                .imageUrl(request.getImageUrl())
                .displayOrder(request.getDisplayOrder())
                .build();
        return categoryRepository.save(category);
    }

    @Transactional
    public MenuItem addMenuItem(UUID restaurantId, MenuItemRequest request) {
        Restaurant restaurant = restaurantRepository.findById(restaurantId).orElseThrow();
        Category category = categoryRepository.findById(request.getCategoryId()).orElseThrow();
        
        MenuItem item = MenuItem.builder()
                .restaurant(restaurant)
                .category(category)
                .name(request.getName())
                .description(request.getDescription())
                .price(request.getPrice())
                .imageUrl(request.getImageUrl())
                .isVeg(request.isVeg())
                .preparationTime(request.getPreparationTime())
                .displayOrder(request.getDisplayOrder())
                .build();
        
        return menuItemRepository.save(item);
    }

    public List<Order> getRestaurantOrders(String email) {
        User owner = userRepository.findByEmail(email).orElseThrow();
        Restaurant restaurant = restaurantRepository.findByOwner(owner).get(0);
        return orderRepository.findByRestaurantOrderByCreatedAtDesc(restaurant);
    }

    @Transactional
    public void updateOrderStatus(UUID orderId, OrderStatus status) {
        Order order = orderRepository.findById(orderId).orElseThrow();
        order.setStatus(status);
        orderRepository.save(order);
    }
}
