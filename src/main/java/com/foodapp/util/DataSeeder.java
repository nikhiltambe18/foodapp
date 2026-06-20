package com.foodapp.util;

import com.foodapp.entity.*;
import com.foodapp.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.util.Arrays;
import java.util.List;

@Component
@RequiredArgsConstructor
public class DataSeeder implements ApplicationRunner {

    private final UserRepository userRepository;
    private final RestaurantRepository restaurantRepository;
    private final CategoryRepository categoryRepository;
    private final MenuItemRepository menuItemRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    @Transactional
    public void run(ApplicationArguments args) throws Exception {
        if (userRepository.count() > 0) return;

        // Seed Users
        User admin = userRepository.save(User.builder()
                .name("Admin User").email("admin@test.com").phone("9999999999")
                .passwordHash(passwordEncoder.encode("Admin@123")).role(UserRole.ADMIN).build());

        User customer = userRepository.save(User.builder()
                .name("Nikhil Customer").email("customer@test.com").phone("8888888888")
                .passwordHash(passwordEncoder.encode("Test@123")).role(UserRole.CUSTOMER).build());

        User owner1 = userRepository.save(User.builder()
                .name("Owner One").email("owner1@test.com").phone("7777777777")
                .passwordHash(passwordEncoder.encode("Test@123")).role(UserRole.RESTAURANT_OWNER).build());

        User owner2 = userRepository.save(User.builder()
                .name("Owner Two").email("owner2@test.com").phone("6666666666")
                .passwordHash(passwordEncoder.encode("Test@123")).role(UserRole.RESTAURANT_OWNER).build());

        User agent = userRepository.save(User.builder()
                .name("Delivery Agent").email("agent@test.com").phone("5555555555")
                .passwordHash(passwordEncoder.encode("Test@123")).role(UserRole.DELIVERY_AGENT).build());

        // 1. Spice Garden
        Restaurant r1 = restaurantRepository.save(Restaurant.builder()
                .name("Spice Garden").owner(owner1).description("Authentic North Indian Delicacies")
                .cuisineType("North Indian,Mughlai,Biryani").city("Pune").pincode("411001")
                .address("123 MG Road").phone("0201234567").avgDeliveryTime(35).minOrderAmount(200.0).deliveryFee(40.0)
                .imageUrl("https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=800").build());

        seedSpiceGardenMenu(r1);

        // 2. Pizza Paradise
        Restaurant r2 = restaurantRepository.save(Restaurant.builder()
                .name("Pizza Paradise").owner(owner1).description("Best Pizzas in Town")
                .cuisineType("Italian,Pizza").city("Pune").pincode("411002")
                .address("45 Koregaon Park").phone("0202345678").avgDeliveryTime(30).minOrderAmount(150.0).deliveryFee(30.0)
                .imageUrl("https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800").build());

        seedPizzaParadiseMenu(r2);

        // 3. Burger Barn
        Restaurant r3 = restaurantRepository.save(Restaurant.builder()
                .name("Burger Barn").owner(owner2).description("Juicy Burgers & Shakes")
                .cuisineType("Fast Food,Burgers").city("Pune").pincode("411003")
                .address("78 Kalyani Nagar").phone("0203456789").avgDeliveryTime(25).minOrderAmount(100.0).deliveryFee(20.0)
                .imageUrl("https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=800").build());

        seedBurgerBarnMenu(r3);

        // 4. South Spice
        Restaurant r4 = restaurantRepository.save(Restaurant.builder()
                .name("South Spice").owner(owner2).description("Traditional South Indian Flavors")
                .cuisineType("South Indian").city("Pune").pincode("411004")
                .address("90 Baner").phone("0204567890").avgDeliveryTime(20).minOrderAmount(100.0).deliveryFee(20.0)
                .imageUrl("https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=800").build());

        seedSouthSpiceMenu(r4);

        // 5. Dragon Wok
        Restaurant r5 = restaurantRepository.save(Restaurant.builder()
                .name("Dragon Wok").owner(owner2).description("Authentic Chinese Cuisine")
                .cuisineType("Chinese,Asian").city("Pune").pincode("411005")
                .address("12 Viman Nagar").phone("0205678901").avgDeliveryTime(40).minOrderAmount(250.0).deliveryFee(50.0)
                .imageUrl("https://images.unsplash.com/photo-1552611052-33e04de081de?w=800").build());

        seedDragonWokMenu(r5);
    }

    private void seedSpiceGardenMenu(Restaurant r) {
        Category c1 = categoryRepository.save(Category.builder().name("Main Course").restaurant(r).displayOrder(1).build());
        menuItemRepository.save(MenuItem.builder().name("Butter Chicken").price(320.0).category(c1).restaurant(r).isVeg(false).build());
        menuItemRepository.save(MenuItem.builder().name("Dal Makhani").price(220.0).category(c1).restaurant(r).isVeg(true).build());
        
        Category c2 = categoryRepository.save(Category.builder().name("Breads").restaurant(r).displayOrder(2).build());
        menuItemRepository.save(MenuItem.builder().name("Naan").price(40.0).category(c2).restaurant(r).isVeg(true).build());
    }

    private void seedPizzaParadiseMenu(Restaurant r) {
        Category c1 = categoryRepository.save(Category.builder().name("Veg Pizzas").restaurant(r).displayOrder(1).build());
        menuItemRepository.save(MenuItem.builder().name("Margherita").price(249.0).category(c1).restaurant(r).isVeg(true).build());
        menuItemRepository.save(MenuItem.builder().name("Farmhouse").price(329.0).category(c1).restaurant(r).isVeg(true).build());
    }

    private void seedBurgerBarnMenu(Restaurant r) {
        Category c1 = categoryRepository.save(Category.builder().name("Burgers").restaurant(r).displayOrder(1).build());
        menuItemRepository.save(MenuItem.builder().name("Chicken Zinger").price(229.0).category(c1).restaurant(r).isVeg(false).build());
        menuItemRepository.save(MenuItem.builder().name("Veggie Delight").price(179.0).category(c1).restaurant(r).isVeg(true).build());
    }

    private void seedSouthSpiceMenu(Restaurant r) {
        Category c1 = categoryRepository.save(Category.builder().name("Breakfast").restaurant(r).displayOrder(1).build());
        menuItemRepository.save(MenuItem.builder().name("Masala Dosa").price(120.0).category(c1).restaurant(r).isVeg(true).build());
        menuItemRepository.save(MenuItem.builder().name("Idli Sambar").price(90.0).category(c1).restaurant(r).isVeg(true).build());
    }

    private void seedDragonWokMenu(Restaurant r) {
        Category c1 = categoryRepository.save(Category.builder().name("Rice & Noodles").restaurant(r).displayOrder(1).build());
        menuItemRepository.save(MenuItem.builder().name("Veg Fried Rice").price(180.0).category(c1).restaurant(r).isVeg(true).build());
        menuItemRepository.save(MenuItem.builder().name("Schezwan Noodles").price(200.0).category(c1).restaurant(r).isVeg(true).build());
    }
}
