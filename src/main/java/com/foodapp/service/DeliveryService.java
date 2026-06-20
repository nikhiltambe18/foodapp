package com.foodapp.service;

import com.foodapp.entity.DeliveryAgent;
import com.foodapp.entity.Order;
import com.foodapp.entity.OrderStatus;
import com.foodapp.exception.ResourceNotFoundException;
import com.foodapp.repository.DeliveryAgentRepository;
import com.foodapp.repository.OrderRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class DeliveryService {

    private final OrderRepository orderRepository;
    private final DeliveryAgentRepository deliveryAgentRepository;

    public List<Order> getAvailableOrders() {
        return orderRepository.findAll().stream()
                .filter(o -> o.getStatus() == OrderStatus.READY)
                .toList();
    }

    @Transactional
    public void pickupOrder(UUID agentUserId, UUID orderId) {
        DeliveryAgent agent = deliveryAgentRepository.findByUserId(agentUserId)
                .orElseThrow(() -> new ResourceNotFoundException("Agent not found"));
        
        Order order = orderRepository.findById(orderId).orElseThrow();
        
        order.setStatus(OrderStatus.PICKED_UP);
        agent.setAvailable(false);
        agent.setCurrentOrder(order);
        
        orderRepository.save(order);
        deliveryAgentRepository.save(agent);
    }

    @Transactional
    public void deliverOrder(UUID agentUserId, UUID orderId) {
        DeliveryAgent agent = deliveryAgentRepository.findByUserId(agentUserId)
                .orElseThrow(() -> new ResourceNotFoundException("Agent not found"));
        
        Order order = orderRepository.findById(orderId).orElseThrow();
        
        order.setStatus(OrderStatus.DELIVERED);
        agent.setAvailable(true);
        agent.setCurrentOrder(null);
        agent.setTotalDeliveries(agent.getTotalDeliveries() + 1);
        
        orderRepository.save(order);
        deliveryAgentRepository.save(agent);
    }
}
