package client

import (
	"context"
	"errors"
	"time"

	"github.com/tiaguinho/gosoap"
)

type SOAPClient struct {
	client *gosoap.Client
}

func NewSOAPClient(url, username, password string) (*SOAPClient, error) {
	client, err := gosoap.SoapClient(url)
	if err != nil {
		return nil, err
	}
	// Legacy authentication could be handled here, e.g., setting headers
	client.SetBasicAuth(username, password)
	return &SOAPClient{client: client}, nil
}

func (s *SOAPClient) Call(ctx context.Context, action string, params interface{}) (interface{}, error) {
	resp, err := s.client.CallContext(ctx, action, params)
	if err != nil {
		return nil, err
	}
	return resp, nil
}
