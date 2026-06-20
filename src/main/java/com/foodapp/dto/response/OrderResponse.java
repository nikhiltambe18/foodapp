package com.foodapp.dto.response;

import com.foodapp.entity.OrderStatus;
import com.foodapp.entity.PaymentMethod;
import com.foodapp.entity.PaymentStatus;
import lombok.*;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class OrderResponse {
    private UUID id;
    private String restaurantName;
    private String restaurantImage;
    private OrderStatus status;
    private Double subtotal;
    private Double deliveryFee;
    private Double taxes;
    private Double totalAmount;
    private String specialInstructions;
    private Integer estimatedDeliveryTime;
    private PaymentMethod paymentMethod;
    private PaymentStatus paymentStatus;
    private LocalDateTime createdAt;
    private List<OrderItemResponseDTO> items;
}
