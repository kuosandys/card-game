package main

import (
	"log"

	"github.com/kuosandys/omnevo-card-game/backend/config"
	"github.com/kuosandys/omnevo-card-game/backend/server"
)

func main() {
	configs, err := config.Load()
	if err != nil {
		log.Fatalf("Failed to log configs: %v", err)
	}

	server := server.New(configs)

	log.Fatalf("Failed to start server: %v", server.Start())
}
