package model

import "time"

// InventoryItem represents an inventory item
// swagger:model
// +kubebuilder:object:root=true
// +kubebuilder:resource:path=inventoryitems
// +kubebuilder:printcolumn:name="ItemID",type=string,JSONPath=`.ItemID`
// +kubebuilder:printcolumn:name="ProductID",type=string,JSONPath=`.ProductID`
// +kubebuilder:printcolumn:name="QuantityAvailable",type=int,JSONPath=`.QuantityAvailable`
// +kubebuilder:printcolumn:name="LastUpdated",type=string,JSONPath=`.LastUpdated`
type InventoryItem struct {
	ItemID           string    `json:"itemId" binding:"required"`
	ProductID        string    `json:"productId" binding:"required"`
	QuantityAvailable int       `json:"quantityAvailable"`
	LastUpdated      time.Time `json:"lastUpdated"`
}

type InventoryAdjustment struct {
	ItemID    string `json:"itemId" binding:"required"`
	Adjustment int    `json:"adjustment" binding:"required"`
}

type InventoryAdjustmentRequest struct {
	Adjustments []InventoryAdjustment `json:"adjustments" binding:"required,dive,required"`
}

type InventoryAdjustmentResponse struct {
	Success bool   `json:"success"`
	Message string `json:"message"`
}
