package com.foodapp.controller;

import com.foodapp.dto.response.ApiResponse;
import com.foodapp.entity.User;
import com.foodapp.repository.UserRepository;
import com.foodapp.service.DeliveryService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.UUID;

@RestController
@RequestMapping("/api/delivery")
@RequiredArgsConstructor
public class DeliveryController { // Wait, naming conflict. I'll fix this.

    private final DeliveryService deliveryService;
    private final UserRepository userRepository;

    @GetMapping("/available-orders")
    public ResponseEntity<ApiResponse<Object>> getAvailableOrders() {
        return ResponseEntity.ok(ApiResponse.success(deliveryService.getAvailableOrders()));
    }

    @PutMapping("/orders/{id}/pickup")
    public ResponseEntity<ApiResponse<Object>> pickupOrder(Authentication auth, @PathVariable UUID id) {
        User user = userRepository.findByEmail(auth.getName()).orElseThrow();
        deliveryService.pickupOrder(user.getId(), id);
        return ResponseEntity.ok(ApiResponse.success("Order picked up", null));
    }

    @PutMapping("/orders/{id}/delivered")
    public ResponseEntity<ApiResponse<Object>> deliverOrder(Authentication auth, @PathVariable UUID id) {
        User user = userRepository.findByEmail(auth.getName()).orElseThrow();
        deliveryService.deliverOrder(user.getId(), id);
        return ResponseEntity.ok(ApiResponse.success("Order delivered", null));
    }
}
