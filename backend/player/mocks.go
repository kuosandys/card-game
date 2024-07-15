package player

import (
	"context"

	"github.com/kuosandys/omnevo-card-game/backend/internal/api"
)

type MockPlayerService struct {
	GetPlayersFn   func(ctx context.Context, sortBy *string, sortOrder *SortOrder) ([]*Player, error)
	SubmitPlayerFn func(ctx context.Context, player *Player) (*Player, error)
}

func (m *MockPlayerService) GetPlayers(ctx context.Context, sortBy *string, sortOrder *SortOrder) ([]*Player, error) {
	return m.GetPlayersFn(ctx, sortBy, sortOrder)
}

func (m *MockPlayerService) SubmitPlayer(ctx context.Context, player *Player) (*Player, error) {
	return m.SubmitPlayerFn(ctx, player)
}

type MockPlayerRepository struct {
	players []*api.ApiPlayer
	err     error
}

func (m *MockPlayerRepository) FetchPlayers(ctx context.Context) ([]*api.ApiPlayer, error) {
	return m.players, m.err
}

func (m *MockPlayerRepository) SubmitPlayer(ctx context.Context, player *api.ApiPlayer) (*api.ApiPlayer, error) {
	if m.err != nil {
		return nil, m.err
	}
	return player, nil
}
