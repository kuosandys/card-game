package main

import (
	"context"
	"net/http"
	"os"
	"os/signal"

	"github.com/kuosandys/omnevo-card-game/backend/app"
	"github.com/kuosandys/omnevo-card-game/backend/config"
	"github.com/kuosandys/omnevo-card-game/backend/logger"
)

//go:generate go run github.com/99designs/gqlgen generate

func main() {
	logger := logger.NewLogger(os.Stdout)

	cfg, err := config.Load()
	if err != nil {
		logger.Error("Failed to load config:", err)
		os.Exit(1)
	}

	app, err := app.NewApp(cfg, logger)
	if err != nil {
		logger.Error("Failed to initiate app:", err)
		os.Exit(1)
	}

	ctx, cancel := context.WithCancel(context.Background())
	defer cancel()

	// Listen for OS interrupt signls.
	go func() {
		c := make(chan os.Signal, 1)
		signal.Notify(c, os.Interrupt)
		<-c
		logger.Info("Received OS interrupt signal, stopping app.")
		cancel()
	}()

	logger.Info("Starting app on port", cfg.Port)
	err = app.Run(ctx)
	if err != nil && err != http.ErrServerClosed {
		logger.Error("Failed to run app:", err)
		os.Exit(1)
	}
}
