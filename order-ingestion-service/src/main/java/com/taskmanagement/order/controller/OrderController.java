package com.taskmanagement.order.controller;

import com.taskmanagement.order.model.OrderRequest;
import com.taskmanagement.order.model.OrderResponse;
import com.taskmanagement.order.service.OrderService;
import jakarta.validation.Valid;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/orders")
public class OrderController {

    private final OrderService orderService;
    private static final Logger logger = LoggerFactory.getLogger(OrderController.class);

    public OrderController(OrderService orderService) {
        this.orderService = orderService;
    }

    @PostMapping
    public ResponseEntity<OrderResponse> createOrder(@Valid @RequestBody OrderRequest orderRequest) {
        String traceId = UUID.randomUUID().toString();
        logger.info("[{}] Received create order request", traceId);
        OrderResponse response = orderService.createOrder(orderRequest, traceId);
        logger.info("[{}] Order created with ID: {}", traceId, response.getOrderId());
        return new ResponseEntity<>(response, HttpStatus.CREATED);
    }

    @GetMapping
    public ResponseEntity<List<OrderResponse>> listOrders(@RequestParam(required = false) String status) {
        String traceId = UUID.randomUUID().toString();
        logger.info("[{}] Received list orders request with status: {}", traceId, status);
        List<OrderResponse> orders = orderService.listOrders(status, traceId);
        return ResponseEntity.ok(orders);
    }
}
