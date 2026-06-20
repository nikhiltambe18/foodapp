package com.foodapp.repository;

import com.foodapp.entity.DeliveryAgent;
import com.foodapp.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface DeliveryAgentRepository extends JpaRepository<DeliveryAgent, UUID> {
    Optional<DeliveryAgent> findByUser(User user);
    Optional<DeliveryAgent> findByUserId(UUID userId);
    List<DeliveryAgent> findByIsAvailableTrue();
}
