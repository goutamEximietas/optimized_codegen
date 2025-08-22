package service

import (
	"context"
	"errors"
	"time"

	"github.com/sony/gobreaker"
	"erp_integration/client"
	"log"
)

type ERPService struct {
	soapClient *client.SOAPClient
	breaker   *gobreaker.CircuitBreaker
}

func NewERPService(soapClient *client.SOAPClient) *ERPService {
	cbSettings := gobreaker.Settings{
		Name:        "ERPServiceCircuitBreaker",
		MaxRequests: 5,
		Interval:    60 * time.Second,
		Timeout:     30 * time.Second,
		ReadyToTrip: func(counts gobreaker.Counts) bool {
			return counts.ConsecutiveFailures > 3
		},
	}
	breaker := gobreaker.NewCircuitBreaker(cbSettings)
	return &ERPService{soapClient: soapClient, breaker: breaker}
}

func (s *ERPService) SyncData(ctx context.Context, action string, params interface{}) (interface{}, error) {
	result, err := s.breaker.Execute(func() (interface{}, error) {
		resp, err := s.soapClient.Call(ctx, action, params)
		if err != nil {
			log.Printf("SOAP call failed: %v", err)
			return nil, err
		}
		return resp, nil
	})
	if err != nil {
		return nil, err
	}
	return result, nil
}
