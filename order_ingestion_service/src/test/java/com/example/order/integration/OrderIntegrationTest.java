package com.example.order.integration;

import com.example.order.OrderIngestionServiceApplication;
import com.example.order.model.Order;
import com.example.order.repository.OrderRepository;
import org.apache.kafka.clients.consumer.ConsumerRecord;
import org.apache.kafka.common.serialization.StringDeserializer;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.kafka.annotation.KafkaListener;
import org.springframework.kafka.core.DefaultKafkaConsumerFactory;
import org.springframework.kafka.test.context.EmbeddedKafka;
import org.springframework.kafka.test.utils.KafkaTestUtils;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.web.client.RestTemplate;

import java.util.HashMap;
import java.util.Map;
import java.util.concurrent.BlockingQueue;
import java.util.concurrent.LinkedBlockingQueue;
import java.util.concurrent.TimeUnit;

import static org.junit.jupiter.api.Assertions.*;

@SpringBootTest(classes = OrderIngestionServiceApplication.class, webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT)
@EmbeddedKafka(partitions = 1, topics = {"order-created"}, brokerProperties = {"listeners=PLAINTEXT://localhost:9092", "port=9092"})
@ActiveProfiles("test")
public class OrderIntegrationTest {

    @Autowired
    private OrderRepository orderRepository;

    private RestTemplate restTemplate = new RestTemplate();

    private BlockingQueue<ConsumerRecord<String, String>> records;

    @BeforeEach
    public void setUp() {
        records = new LinkedBlockingQueue<>();
    }

    @AfterEach
    public void tearDown() {
        orderRepository.deleteAll();
    }

    @KafkaListener(topics = "order-created", groupId = "test-group")
    public void listen(ConsumerRecord<String, String> record) {
        records.add(record);
    }

    @Test
    public void testCreateOrderAndKafkaMessage() throws Exception {
        Order order = new Order("test123", "P001", 10);
        Order savedOrder = restTemplate.postForObject("http://localhost:8080/api/v1/orders", order, Order.class);

        assertNotNull(savedOrder);
        assertEquals("test123", savedOrder.getOrderId());

        ConsumerRecord<String, String> record = records.poll(10, TimeUnit.SECONDS);
        assertNotNull(record);
        assertEquals("test123", record.value());
    }
}
