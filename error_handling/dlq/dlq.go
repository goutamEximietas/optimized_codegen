package dlq

import (
	"log"
)

type DLQ struct {
	messages []string
}

func NewDLQ() *DLQ {
	return &DLQ{messages: make([]string, 0)}
}

func (d *DLQ) Add(message string) {
	log.Printf("Adding message to DLQ: %s", message)
	d.messages = append(d.messages, message)
}

func (d *DLQ) GetAll() []string {
	return d.messages
}
