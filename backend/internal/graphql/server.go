package graphql

import (
	"net/http"

	"github.com/99designs/gqlgen/graphql/handler"
	"github.com/kuosandys/omnevo-card-game/backend/player"
	"github.com/rs/cors"
)

// GraphQLServer handles GraphQL API requests.
type GraphQLServer struct {
	handler http.Handler
}

// NewGraphQLServer creates a new GraphQLServer with a handler.
func NewGraphQLServer(playerService player.PlayerService, allowedOrigins []string) *GraphQLServer {
	config := Config{Resolvers: &Resolver{
		PlayerService: playerService,
	}}
	srv := handler.NewDefaultServer(NewExecutableSchema(config))

	cors := cors.New(cors.Options{
		AllowedOrigins: allowedOrigins,
		AllowedMethods: []string{"GET", "POST", "OPTIONS"},
		AllowedHeaders: []string{"Content-Type", "Authorization"},
	})

	return &GraphQLServer{
		handler: cors.Handler(srv),
	}
}

// Handler returns the HTTP handler handling queries.
func (g *GraphQLServer) Handler() http.Handler {
	return g.handler
}
