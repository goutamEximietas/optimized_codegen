package com.taskmanagement.order.controller;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.taskmanagement.order.model.OrderRequest;
import com.taskmanagement.order.model.OrderRequest.OrderItem;
import com.taskmanagement.order.service.OrderService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.setup.MockMvcBuilders;

import java.util.Collections;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

public class OrderControllerTest {

    private MockMvc mockMvc;

    @Mock
    private OrderService orderService;

    @InjectMocks
    private OrderController orderController;

    private ObjectMapper objectMapper = new ObjectMapper();

    @BeforeEach
    public void setup() {
        MockitoAnnotations.openMocks(this);
        mockMvc = MockMvcBuilders.standaloneSetup(orderController).build();
    }

    @Test
    public void testCreateOrder() throws Exception {
        OrderRequest orderRequest = new OrderRequest();
        orderRequest.setCustomerId("cust123");
        OrderItem item = new OrderItem();
        item.setProductId("prod456");
        item.setQuantity(2);
        orderRequest.setItems(Collections.singletonList(item));

        when(orderService.createOrder(any(OrderRequest.class), any(String.class))).thenReturn(null);

        mockMvc.perform(post("/api/v1/orders")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(orderRequest)))
                .andExpect(status().isCreated());
    }

    @Test
    public void testListOrders() throws Exception {
        when(orderService.listOrders(null, null)).thenReturn(Collections.emptyList());

        mockMvc.perform(get("/api/v1/orders"))
                .andExpect(status().isOk());
    }
}
