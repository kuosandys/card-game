package player

import (
	"context"
)

// PlayerService defines an interface for interacting with the Player domain.
type PlayerService interface {
	GetPlayers(ctx context.Context) ([]*Player, error)
}

type playerService struct {
	repo PlayerRepository
}

var _ PlayerService = (*playerService)(nil)

// NewPlayerService creates a new player service with a given repo (e.g. an external API client).
func NewPlayerService(repo PlayerRepository) *playerService {
	return &playerService{
		repo: repo,
	}
}

// GetPlayers gets all players.
func (p *playerService) GetPlayers(ctx context.Context) ([]*Player, error) {
	return p.repo.FetchPlayers(ctx)
}
