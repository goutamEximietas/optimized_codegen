package idempotency

import (
	"sync"
)

type IdempotencyStore struct {
	store map[string]bool
	mu    sync.RWMutex
}

func NewIdempotencyStore() *IdempotencyStore {
	return &IdempotencyStore{store: make(map[string]bool)}
}

func (s *IdempotencyStore) IsProcessed(key string) bool {
	s.mu.RLock()
	defer s.mu.RUnlock()
	return s.store[key]
}

func (s *IdempotencyStore) MarkProcessed(key string) {
	s.mu.Lock()
	defer s.mu.Unlock()
	s.store[key] = true
}
