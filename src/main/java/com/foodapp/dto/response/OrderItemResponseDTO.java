package com.foodapp.dto.response;

import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class OrderItemResponseDTO {
    private String name;
    private Integer quantity;
    private Double unitPrice;
    private Double totalPrice;
}
