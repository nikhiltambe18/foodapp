package com.foodapp.service;

import com.foodapp.dto.response.StatsResponse;
import com.foodapp.entity.Order;
import com.foodapp.entity.Restaurant;
import com.foodapp.entity.User;
import com.foodapp.repository.OrderRepository;
import com.foodapp.repository.RestaurantRepository;
import com.foodapp.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class AdminService {

    private final UserRepository userRepository;
    private final RestaurantRepository restaurantRepository;
    private final OrderRepository orderRepository;

    public StatsResponse getStats() {
        long totalUsers = userRepository.count();
        long totalRestaurants = restaurantRepository.count();
        List<Order> allOrders = orderRepository.findAll();
        
        double totalRevenue = allOrders.stream().mapToDouble(Order::getTotalAmount).sum();
        
        LocalDateTime startOfDay = LocalDate.now().atStartOfDay();
        long ordersToday = allOrders.stream().filter(o -> o.getCreatedAt().isAfter(startOfDay)).count();
        double revenueToday = allOrders.stream()
                .filter(o -> o.getCreatedAt().isAfter(startOfDay))
                .mapToDouble(Order::getTotalAmount).sum();

        return StatsResponse.builder()
                .totalUsers(totalUsers)
                .totalRestaurants(totalRestaurants)
                .totalOrders(allOrders.size())
                .totalRevenue(totalRevenue)
                .ordersToday(ordersToday)
                .revenueToday(revenueToday)
                .build();
    }

    public List<User> getAllUsers() {
        return userRepository.findAll();
    }

    public List<Restaurant> getAllRestaurants() {
        return restaurantRepository.findAll();
    }
}
