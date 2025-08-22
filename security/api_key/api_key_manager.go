package api_key

import (
	"errors"
	"sync"
)

type APIKeyManager struct {
	keys map[string]string // apiKey -> role
	mu   sync.RWMutex
}

func NewAPIKeyManager() *APIKeyManager {
	return &APIKeyManager{
		keys: make(map[string]string),
	}
}

func (m *APIKeyManager) AddKey(apiKey, role string) {
	m.mu.Lock()
	defer m.mu.Unlock()
	m.keys[apiKey] = role
}

func (m *APIKeyManager) ValidateKey(apiKey string) (string, error) {
	m.mu.RLock()
	defer m.mu.RUnlock()
	role, exists := m.keys[apiKey]
	if !exists {
		return "", errors.New("invalid API key")
	}
	return role, nil
}
