package player

import (
	"context"

	"github.com/kuosandys/omnevo-card-game/backend/internal/api"
)

type PlayerRepository interface {
	FetchPlayers(ctx context.Context) ([]*api.ApiPlayer, error)
}
