package service

import (
	"context"
	"encoding/json"
	"log"

	"github.com/go-redis/redis/v8"
)

type InventoryService struct {
	redisClient *redis.Client
}

func NewInventoryService(cfg *Config) *InventoryService {
	client := redis.NewClient(&redis.Options{
		Addr:     cfg.RedisAddr,
		Password: cfg.RedisPassword,
		DB:       cfg.RedisDB,
	})
	return &InventoryService{redisClient: client}
}

func (s *InventoryService) GetInventory(ctx context.Context, productCode string) (int, error) {
	val, err := s.redisClient.Get(ctx, productCode).Result()
	if err == redis.Nil {
		return 0, nil
	} else if err != nil {
		return 0, err
	}
	var quantity int
	if err := json.Unmarshal([]byte(val), &quantity); err != nil {
		return 0, err
	}
	return quantity, nil
}

func (s *InventoryService) SetInventory(ctx context.Context, productCode string, quantity int) error {
	data, err := json.Marshal(quantity)
	if err != nil {
		return err
	}
	return s.redisClient.Set(ctx, productCode, data, 0).Err()
}
