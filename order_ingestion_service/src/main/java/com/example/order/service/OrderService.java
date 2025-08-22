package com.example.order.service;

import com.example.order.model.Order;
import com.example.order.repository.OrderRepository;
import org.apache.commons.csv.CSVFormat;
import org.apache.commons.csv.CSVRecord;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.stereotype.Service;

import java.io.BufferedReader;
import java.io.IOException;
import java.util.ArrayList;
import java.util.List;

@Service
public class OrderService {

    private static final String TOPIC = "order-created";

    @Autowired
    private OrderRepository orderRepository;

    @Autowired
    private KafkaTemplate<String, String> kafkaTemplate;

    public Order saveOrder(Order order) {
        Order savedOrder = orderRepository.save(order);
        // Publish to Kafka
        kafkaTemplate.send(TOPIC, savedOrder.getOrderId());
        return savedOrder;
    }

    public void processCsv(BufferedReader reader) throws IOException {
        Iterable<CSVRecord> records = CSVFormat.DEFAULT
                .withHeader("orderId", "productCode", "quantity")
                .withFirstRecordAsHeader()
                .parse(reader);

        List<Order> orders = new ArrayList<>();
        for (CSVRecord record : records) {
            Order order = new Order(
                    record.get("orderId"),
                    record.get("productCode"),
                    Integer.parseInt(record.get("quantity"))
            );
            orders.add(order);
        }
        orderRepository.saveAll(orders);
        // Publish each order to Kafka
        for (Order order : orders) {
            kafkaTemplate.send(TOPIC, order.getOrderId());
        }
    }
}
