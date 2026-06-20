package com.foodapp.dto.response;

import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class StatsResponse {
    private long totalUsers;
    private long totalRestaurants;
    private long totalOrders;
    private double totalRevenue;
    private long ordersToday;
    private double revenueToday;
}
