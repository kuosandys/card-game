package app

import (
	"context"
	"fmt"
	"net/http"

	"github.com/kuosandys/omnevo-card-game/backend/config"
	"github.com/kuosandys/omnevo-card-game/backend/internal/api"
	"github.com/kuosandys/omnevo-card-game/backend/internal/graphql"
	"github.com/kuosandys/omnevo-card-game/backend/logger"
	"github.com/kuosandys/omnevo-card-game/backend/player"
)

const (
	QUERY_ENDPOINT = "/query"
)

// app is the main application and is an HTTP server.
type app struct {
	httpServer *http.Server
	logger     *logger.Logger
}

// NewApp creates a new app with the provided configurations.
func NewApp(cfg *config.Config, logger *logger.Logger) (*app, error) {
	cardGameClient := api.NewCardGameClient(cfg.CardGameAPI, cfg.HttpClientTimeout, logger)
	playersService := player.NewPlayerService(cardGameClient, logger)
	graphQLServer := graphql.NewGraphQLServer(playersService, cfg.AllowedOrigins)

	mux := http.NewServeMux()
	mux.Handle(QUERY_ENDPOINT, graphQLServer.Handler())

	httpServer := &http.Server{
		Addr:    fmt.Sprintf(":%s", cfg.Port),
		Handler: mux,
	}

	return &app{httpServer: httpServer, logger: logger}, nil
}

// Run starts the app, running the HTTP server.
func (a *app) Run(ctx context.Context) error {
	go func() {
		<-ctx.Done()
		a.httpServer.Shutdown(context.Background())
	}()

	return a.httpServer.ListenAndServe()
}
