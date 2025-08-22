package service

import (
	"errors"
	"sync"
	"time"

	"github.com/sirupsen/logrus"
	"github.com/taskmanagement/inventory-management-service/internal/kafka"
	"github.com/taskmanagement/inventory-management-service/internal/model"
)

type InventoryService struct {
	kafkaWriter *kafka.KafkaWriter
	mu          sync.Mutex
	inventory   map[string]model.InventoryItem
}

func NewInventoryService(kafkaWriter *kafka.KafkaWriter) *InventoryService {
	return &InventoryService{
		kafkaWriter: kafkaWriter,
		inventory:   make(map[string]model.InventoryItem),
	}
}

func (s *InventoryService) GetInventoryItem(itemId string, traceId string) (model.InventoryItem, error) {
	s.mu.Lock()
	defer s.mu.Unlock()

	item, exists := s.inventory[itemId]
	if !exists {
		return model.InventoryItem{}, errors.New("inventory item not found")
	}
	logrus.Infof("[%s] Retrieved inventory item: %s", traceId, itemId)
	return item, nil
}

func (s *InventoryService) AdjustInventory(req model.InventoryAdjustmentRequest, traceId string) (model.InventoryAdjustmentResponse, error) {
	s.mu.Lock()
	defer s.mu.Unlock()

	for _, adj := range req.Adjustments {
		item, exists := s.inventory[adj.ItemID]
		if !exists {
			// Create new item with zero quantity
			item = model.InventoryItem{
				ItemID:           adj.ItemID,
				ProductID:        "unknown",
				QuantityAvailable: 0,
				LastUpdated:      time.Now(),
			}
		}
		item.QuantityAvailable += adj.Adjustment
		item.LastUpdated = time.Now()
		s.inventory[adj.ItemID] = item
		logrus.Infof("[%s] Adjusted inventory for item %s by %d", traceId, adj.ItemID, adj.Adjustment)
	}

	// Publish inventory update event
	err := s.kafkaWriter.WriteMessage(traceId, "inventory-updates", "Inventory adjusted")
	if err != nil {
		logrus.Errorf("[%s] Failed to publish inventory update: %v", traceId, err)
		return model.InventoryAdjustmentResponse{Success: false, Message: err.Error()}, err
	}

	return model.InventoryAdjustmentResponse{Success: true, Message: "Inventory adjusted successfully"}, nil
}

func (s *InventoryService) HandleInventoryReserved(message string) {
	// Handle inventory reserved event from Kafka
	logrus.Infof("Received inventory reserved message: %s", message)
	// Implementation of business logic to update inventory based on reserved orders
}
