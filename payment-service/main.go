package main

import (
	"encoding/json"
	"fmt"
	"net/http"
)

type Payment struct {
	BookingID int     `json:"booking_id"`
	Amount    float64 `json:"amount"`
}

func chargeHandler(w http.ResponseWriter, r *http.Request) {
	var p Payment
	json.NewDecoder(r.Body).Decode(&p)
	msg := fmt.Sprintf("Payment of %.2f received for booking %d", p.Amount, p.BookingID)
	json.NewEncoder(w).Encode(map[string]string{"status": msg})
}

func main() {
	http.HandleFunc("/charge", chargeHandler)
	fmt.Println("Payment service running on port 4104")
	http.ListenAndServe(":4104", nil)
}
