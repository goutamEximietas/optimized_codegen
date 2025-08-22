package com.example.order.service;

import com.example.order.model.Order;
import com.example.order.repository.OrderRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;
import org.springframework.kafka.core.KafkaTemplate;

import java.io.BufferedReader;
import java.io.StringReader;
import java.util.Arrays;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

public class OrderServiceTest {

    @Mock
    private OrderRepository orderRepository;

    @Mock
    private KafkaTemplate<String, String> kafkaTemplate;

    @InjectMocks
    private OrderService orderService;

    @BeforeEach
    public void setUp() {
        MockitoAnnotations.openMocks(this);
    }

    @Test
    public void testSaveOrder() {
        Order order = new Order("123", "P001", 10);
        when(orderRepository.save(any(Order.class))).thenReturn(order);

        Order savedOrder = orderService.saveOrder(order);

        verify(orderRepository, times(1)).save(order);
        verify(kafkaTemplate, times(1)).send("order-created", "123");
    }

    @Test
    public void testProcessCsv() throws Exception {
        String csvData = "orderId,productCode,quantity\n123,P001,10\n456,P002,5";
        BufferedReader reader = new BufferedReader(new StringReader(csvData));

        orderService.processCsv(reader);

        verify(orderRepository, times(1)).saveAll(any());
        verify(kafkaTemplate, times(2)).send(eq("order-created"), anyString());
    }
}
