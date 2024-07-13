package main

import (
	"context"
	"log"
	"os"
	"os/signal"

	"github.com/kuosandys/omnevo-card-game/backend/app"
	"github.com/kuosandys/omnevo-card-game/backend/config"
)

//go:generate go run github.com/99designs/gqlgen generate

func main() {
	cfg, err := config.Load()
	if err != nil {
		log.Fatalf("Failed to load config: %v", err)
	}

	app, err := app.NewApp(cfg)
	if err != nil {
		log.Fatalf("Failed to initiate app: %v", err)
	}

	ctx, cancel := context.WithCancel(context.Background())
	defer cancel()

	// Listen for OS interrupt signls.
	go func() {
		c := make(chan os.Signal, 1)
		signal.Notify(c, os.Interrupt)
		<-c
		cancel()
	}()

	log.Fatal(app.Run(ctx))
}
