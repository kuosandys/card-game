package server

import (
	"fmt"
	"log"
	"net/http"

	"github.com/kuosandys/omnevo-card-game/backend/config"
)

type Server struct {
	httpServer *http.Server
}

func New(config *config.Config) *Server {
	return &Server{
		httpServer: &http.Server{
			Addr: fmt.Sprintf(":%v", config.Port),
		},
	}
}

func (s *Server) Start() error {
	log.Printf("Starting server on port %s", s.httpServer.Addr)
	return s.httpServer.ListenAndServe()
}
