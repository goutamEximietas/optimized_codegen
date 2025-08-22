package com.taskmanagement.order.service.impl;

import com.taskmanagement.order.model.OrderRequest;
import com.taskmanagement.order.model.OrderResponse;
import com.taskmanagement.order.service.OrderService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.util.ArrayList;
import java.util.List;
import java.util.UUID;

@Service
public class OrderServiceImpl implements OrderService {

    private static final Logger logger = LoggerFactory.getLogger(OrderServiceImpl.class);
    private final KafkaTemplate<String, String> kafkaTemplate;

    private final List<OrderResponse> orders = new ArrayList<>(); // In-memory store for demo

    public OrderServiceImpl(KafkaTemplate<String, String> kafkaTemplate) {
        this.kafkaTemplate = kafkaTemplate;
    }

    @Override
    public OrderResponse createOrder(OrderRequest orderRequest, String traceId) {
        String orderId = UUID.randomUUID().toString();
        String status = "CREATED";
        String createdAt = Instant.now().toString();

        OrderResponse orderResponse = new OrderResponse(orderId, status, createdAt);
        orders.add(orderResponse);

        // Publish to Kafka topic order-created
        try {
            String message = String.format("{\"orderId\":\"%s\",\"customerId\":\"%s\"}", orderId, orderRequest.getCustomerId());
            kafkaTemplate.send("order-created", message);
            logger.info("[{}] Published order-created event for orderId: {}", traceId, orderId);
        } catch (Exception e) {
            logger.error("[{}] Failed to publish order-created event: {}", traceId, e.getMessage());
        }

        return orderResponse;
    }

    @Override
    public List<OrderResponse> listOrders(String status, String traceId) {
        // For demo, ignoring status filter
        logger.info("[{}] Listing orders, count: {}", traceId, orders.size());
        return new ArrayList<>(orders);
    }
}
