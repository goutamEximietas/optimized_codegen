package kafka

import (
	"context"
	"time"

	"github.com/segmentio/kafka-go"
	"github.com/sirupsen/logrus"
)

type KafkaReader struct {
	reader *kafka.Reader
}

type KafkaWriter struct {
	writer *kafka.Writer
}

func NewKafkaReader(topic string, groupID string) *KafkaReader {
	return &KafkaReader{
		reader: kafka.NewReader(kafka.ReaderConfig{
			Brokers: []string{"localhost:9092"},
			Topic:   topic,
			GroupID: groupID,
		}),
	}
}

func NewKafkaWriter(topic string) *KafkaWriter {
	return &KafkaWriter{
		writer: &kafka.Writer{
			Addr:     kafka.TCP("localhost:9092"),
			Topic:    topic,
			Balancers: []kafka.Balancer{kafka.LeastBytes},
		},
	}
}

func (kr *KafkaReader) Consume(handler func(string)) {
	for {
		m, err := kr.reader.ReadMessage(context.Background())
		if err != nil {
			logrus.Errorf("Error reading Kafka message: %v", err)
			continue
		}
		logrus.Infof("Received message: %s", string(m.Value))
		handler(string(m.Value))
	}
}

func (kw *KafkaWriter) WriteMessage(traceId string, topic string, message string) error {
	msg := kafka.Message{
		Key:   []byte(traceId),
		Value: []byte(message),
	}
	return kw.writer.WriteMessages(context.Background(), msg)
}
