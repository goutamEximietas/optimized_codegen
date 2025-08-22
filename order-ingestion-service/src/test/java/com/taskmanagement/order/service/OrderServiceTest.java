package com.taskmanagement.order.service;

import com.taskmanagement.order.model.OrderRequest;
import com.taskmanagement.order.model.OrderResponse;
import com.taskmanagement.order.service.impl.OrderServiceImpl;
import org.apache.kafka.clients.producer.ProducerRecord;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.ArgumentCaptor;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;
import org.springframework.kafka.core.KafkaTemplate;

import java.util.Collections;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

public class OrderServiceTest {

    @Mock
    private KafkaTemplate<String, String> kafkaTemplate;

    private OrderServiceImpl orderService;

    @BeforeEach
    public void setup() {
        MockitoAnnotations.openMocks(this);
        orderService = new OrderServiceImpl(kafkaTemplate);
    }

    @Test
    public void testCreateOrderPublishesKafkaEvent() {
        OrderRequest orderRequest = new OrderRequest();
        orderRequest.setCustomerId("cust123");
        OrderRequest.OrderItem item = new OrderRequest.OrderItem();
        item.setProductId("prod456");
        item.setQuantity(2);
        orderRequest.setItems(Collections.singletonList(item));

        orderService.createOrder(orderRequest, "trace-123");

        ArgumentCaptor<String> topicCaptor = ArgumentCaptor.forClass(String.class);
        ArgumentCaptor<String> messageCaptor = ArgumentCaptor.forClass(String.class);

        verify(kafkaTemplate, times(1)).send(topicCaptor.capture(), messageCaptor.capture());

        assertEquals("order-created", topicCaptor.getValue());
        assertTrue(messageCaptor.getValue().contains("cust123"));
    }

    @Test
    public void testListOrdersReturnsOrders() {
        var orders = orderService.listOrders(null, "trace-456");
        assertNotNull(orders);
    }
}
