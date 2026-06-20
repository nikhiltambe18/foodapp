package com.foodapp.service;

import com.foodapp.dto.request.OrderRequest;
import com.foodapp.entity.*;
import com.foodapp.exception.ResourceNotFoundException;
import com.foodapp.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class OrderService {

    private final OrderRepository orderRepository;
    private final UserRepository userRepository;
    private final RestaurantRepository restaurantRepository;
    private final AddressRepository addressRepository;
    private final MenuItemRepository menuItemRepository;

    @Transactional
    public Order placeOrder(String email, OrderRequest request) {
        User customer = userRepository.findByEmail(email).orElseThrow();
        Restaurant restaurant = restaurantRepository.findById(request.getRestaurantId())
                .orElseThrow(() -> new ResourceNotFoundException("Restaurant not found"));
        Address address = addressRepository.findById(request.getDeliveryAddressId())
                .orElseThrow(() -> new ResourceNotFoundException("Address not found"));

        double subtotal = 0;
        List<OrderItem> orderItems = new ArrayList<>();

        Order order = Order.builder()
                .customer(customer)
                .restaurant(restaurant)
                .deliveryAddress(address)
                .status(OrderStatus.PLACED)
                .paymentMethod(PaymentMethod.valueOf(request.getPaymentMethod()))
                .paymentStatus(PaymentStatus.PENDING)
                .specialInstructions(request.getSpecialInstructions())
                .deliveryFee(restaurant.getDeliveryFee())
                .build();

        for (var itemReq : request.getItems()) {
            MenuItem menuItem = menuItemRepository.findById(itemReq.getMenuItemId()).orElseThrow();
            double itemTotal = menuItem.getPrice() * itemReq.getQuantity();
            subtotal += itemTotal;

            orderItems.add(OrderItem.builder()
                    .order(order)
                    .menuItem(menuItem)
                    .name(menuItem.getName())
                    .quantity(itemReq.getQuantity())
                    .unitPrice(menuItem.getPrice())
                    .totalPrice(itemTotal)
                    .build());
        }

        double taxes = subtotal * 0.05; // 5% GST
        order.setSubtotal(subtotal);
        order.setTaxes(taxes);
        order.setTotalAmount(subtotal + taxes + order.getDeliveryFee());
        order.setItems(orderItems);
        order.setEstimatedDeliveryTime(restaurant.getAvgDeliveryTime() + 10);

        return orderRepository.save(order);
    }

    public List<Order> getCustomerOrders(String email) {
        User customer = userRepository.findByEmail(email).orElseThrow();
        return orderRepository.findByCustomerOrderByCreatedAtDesc(customer);
    }

    public Order getOrderDetails(UUID orderId) {
        return orderRepository.findById(orderId)
                .orElseThrow(() -> new ResourceNotFoundException("Order not found"));
    }

    @Transactional
    public void cancelOrder(UUID orderId) {
        Order order = orderRepository.findById(orderId).orElseThrow();
        if (order.getStatus() == OrderStatus.PLACED) {
            order.setStatus(OrderStatus.CANCELLED);
            orderRepository.save(order);
        } else {
            throw new RuntimeException("Order cannot be cancelled at this stage");
        }
    }
}
