package com.foodapp.dto.request;

import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import lombok.*;

import java.util.List;
import java.util.UUID;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class OrderRequest {
    @NotNull(message = "Restaurant ID is required")
    private UUID restaurantId;

    @NotEmpty(message = "Items cannot be empty")
    private List<OrderItemRequest> items;

    @NotNull(message = "Delivery address ID is required")
    private UUID deliveryAddressId;

    @NotNull(message = "Payment method is required")
    private String paymentMethod;

    private String specialInstructions;
}
