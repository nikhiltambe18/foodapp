package com.foodapp.controller;

import com.foodapp.dto.request.CategoryRequest;
import com.foodapp.dto.request.MenuItemRequest;
import com.foodapp.dto.request.RestaurantRequest;
import com.foodapp.dto.response.ApiResponse;
import com.foodapp.entity.OrderStatus;
import com.foodapp.service.OwnerService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/api/owner")
@RequiredArgsConstructor
public class OwnerController {

    private final OwnerService ownerService;

    @PostMapping("/restaurants")
    public ResponseEntity<ApiResponse<Object>> createRestaurant(
            Authentication auth, @Valid @RequestBody RestaurantRequest request) {
        return ResponseEntity.ok(ApiResponse.success("Restaurant created", ownerService.createRestaurant(auth.getName(), request)));
    }

    @PostMapping("/restaurants/{id}/categories")
    public ResponseEntity<ApiResponse<Object>> addCategory(
            @PathVariable UUID id, @Valid @RequestBody CategoryRequest request) {
        return ResponseEntity.ok(ApiResponse.success("Category added", ownerService.addCategory(id, request)));
    }

    @PostMapping("/restaurants/{id}/menu")
    public ResponseEntity<ApiResponse<Object>> addMenuItem(
            @PathVariable UUID id, @Valid @RequestBody MenuItemRequest request) {
        return ResponseEntity.ok(ApiResponse.success("Menu item added", ownerService.addMenuItem(id, request)));
    }

    @GetMapping("/orders")
    public ResponseEntity<ApiResponse<Object>> getOrders(Authentication auth) {
        return ResponseEntity.ok(ApiResponse.success(ownerService.getRestaurantOrders(auth.getName())));
    }

    @PutMapping("/orders/{id}/status")
    public ResponseEntity<ApiResponse<Object>> updateOrderStatus(
            @PathVariable UUID id, @RequestBody Map<String, String> body) {
        OrderStatus status = OrderStatus.valueOf(body.get("status"));
        ownerService.updateOrderStatus(id, status);
        return ResponseEntity.ok(ApiResponse.success("Order status updated", null));
    }
}
