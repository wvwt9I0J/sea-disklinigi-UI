package main

import (
	"context"
	"log"
	"net/http"
	"os"
	"os/signal"
	"path/filepath"
	"syscall"
	"time"

	"sea-dental-backend/internal/handlers"
	"sea-dental-backend/internal/middleware"
	"sea-dental-backend/internal/store"
)

func main() {
	port := os.Getenv("PORT")
	if port == "" {
		port = "8080"
	}

	dataPath := os.Getenv("APPOINTMENTS_FILE")
	if dataPath == "" {
		dataPath = filepath.Join("data", "appointments.json")
	}

	appointmentStore, err := store.NewAppointmentStore(dataPath)
	if err != nil {
		log.Fatalf("store init failed: %v", err)
	}

	api, err := handlers.NewAPI(appointmentStore)
	if err != nil {
		log.Fatalf("api init failed: %v", err)
	}

	mux := http.NewServeMux()
	api.Register(mux)

	srv := &http.Server{
		Addr:              "127.0.0.1:" + port,
		Handler:           middleware.Optimize(mux),
		ReadHeaderTimeout: 5 * time.Second,
		ReadTimeout:       10 * time.Second,
		WriteTimeout:      15 * time.Second,
		IdleTimeout:       60 * time.Second,
	}

	go func() {
		log.Printf("Sea Dental Go Engine listening on http://127.0.0.1:%s", port)
		if err := srv.ListenAndServe(); err != nil && err != http.ErrServerClosed {
			log.Fatalf("server error: %v", err)
		}
	}()

	sigCh := make(chan os.Signal, 1)
	signal.Notify(sigCh, os.Interrupt, syscall.SIGTERM)
	<-sigCh

	ctx, cancel := context.WithTimeout(context.Background(), 5*time.Second)
	defer cancel()
	_ = srv.Shutdown(ctx)
	log.Println("Sea Dental Go Engine stopped cleanly.")
}