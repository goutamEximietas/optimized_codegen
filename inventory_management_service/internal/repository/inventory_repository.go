package repository

import (
	"context"
	"encoding/json"

	"github.com/go-redis/redis/v8"
)

type InventoryRepository struct {
	redisClient *redis.Client
}

func NewInventoryRepository(redisClient *redis.Client) *InventoryRepository {
	return &InventoryRepository{redisClient: redisClient}
}

func (r *InventoryRepository) GetQuantity(ctx context.Context, productCode string) (int, error) {
	val, err := r.redisClient.Get(ctx, productCode).Result()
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

func (r *InventoryRepository) SetQuantity(ctx context.Context, productCode string, quantity int) error {
	data, err := json.Marshal(quantity)
	if err != nil {
		return err
	}
	return r.redisClient.Set(ctx, productCode, data, 0).Err()
}
