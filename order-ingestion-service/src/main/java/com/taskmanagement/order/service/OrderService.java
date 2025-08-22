package com.taskmanagement.order.service;

import com.taskmanagement.order.model.OrderRequest;
import com.taskmanagement.order.model.OrderResponse;

import java.util.List;

public interface OrderService {

    OrderResponse createOrder(OrderRequest orderRequest, String traceId);

    List<OrderResponse> listOrders(String status, String traceId);
}
