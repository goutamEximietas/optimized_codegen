package service

import (
	"context"
	"log"
	"time"

	"github.com/segmentio/kafka-go"
)

type KafkaConsumer struct {
	reader *kafka.Reader
	service *InventoryService
}

func NewKafkaConsumer(brokers []string, topic, groupID string, service *InventoryService) *KafkaConsumer {
	reader := kafka.NewReader(kafka.ReaderConfig{
		Brokers: brokers,
		Topic: topic,
		GroupID: groupID,
		MinBytes: 10e3, // 10KB
		MaxBytes: 10e6, // 10MB
		CommitInterval: time.Second,
	})
	return &KafkaConsumer{reader: reader, service: service}
}

func (kc *KafkaConsumer) Start(ctx context.Context) {
	for {
		m, err := kc.reader.ReadMessage(ctx)
		if err != nil {
			log.Printf("Error reading message: %v", err)
			continue
		}
		log.Printf("Message received: %s", string(m.Value))
		// TODO: Process message and update inventory accordingly
	}
}

func (kc *KafkaConsumer) Close() error {
	return kc.reader.Close()
}
