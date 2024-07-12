package player

import "context"

type PlayerRepository interface {
	FetchPlayers(ctx context.Context) ([]*Player, error)
}
