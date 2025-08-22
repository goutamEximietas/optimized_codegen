package com.example.order.controller;

import com.example.order.model.Order;
import com.example.order.service.OrderService;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.mock.web.MockMultipartFile;

import java.io.ByteArrayInputStream;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;

public class OrderControllerTest {

    @Mock
    private OrderService orderService;

    @InjectMocks
    private OrderController orderController;

    public OrderControllerTest() {
        MockitoAnnotations.openMocks(this);
    }

    @Test
    public void testCreateOrder() {
        Order order = new Order("123", "P001", 10);
        when(orderService.saveOrder(any(Order.class))).thenReturn(order);

        ResponseEntity<Order> response = orderController.createOrder(order);

        assertEquals(201, response.getStatusCodeValue());
        assertEquals(order, response.getBody());
    }

    @Test
    public void testUploadCsv() throws Exception {
        String csvContent = "orderId,productCode,quantity\n123,P001,10\n";
        MockMultipartFile file = new MockMultipartFile("file", "orders.csv", "text/csv", csvContent.getBytes());

        ResponseEntity<String> response = orderController.uploadCsv(file);

        assertEquals(200, response.getStatusCodeValue());
        assertEquals("CSV processed successfully", response.getBody());
    }
}
