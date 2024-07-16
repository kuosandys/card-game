package api

import (
	"context"
	"encoding/json"
	"fmt"
	"net/http"
	"time"

	"github.com/kuosandys/omnevo-card-game/backend/logger"
)

const (
	PLAYERS_ENDPOINT = "/player.json"
)

// CardGameClient is a client for interacting with the Card Game API.
type CardGameClient struct {
	baseURL    string
	httpClient *http.Client
	logger     *logger.Logger
}

// NewCardGameClient creates a new CardGameClient with base URL and timeout configured.
func NewCardGameClient(baseURL string, httpClientTimeout time.Duration, logger *logger.Logger) *CardGameClient {
	return &CardGameClient{
		baseURL: baseURL,
		httpClient: &http.Client{
			Timeout: httpClientTimeout,
		},
		logger: logger,
	}
}

// FetchPlayers fetches a list of players.
func (c *CardGameClient) FetchPlayers(ctx context.Context) ([]*ApiPlayer, error) {
	res, err := c.fetch(ctx, PLAYERS_ENDPOINT)
	if err != nil {
		errString := fmt.Errorf("unable to fetching players: %w", err)
		c.logger.Error(errString)
		return nil, err
	}
	defer res.Body.Close()

	if res.StatusCode != http.StatusOK {
		errString := fmt.Errorf("invalid response from Card Game API, status code %d", res.StatusCode)
		c.logger.Error(errString)
		return nil, errString
	}

	var apiPlayers []*ApiPlayer
	err = json.NewDecoder(res.Body).Decode(&apiPlayers)
	if err != nil {
		errString := fmt.Errorf("unable to decode response: %w", err)
		c.logger.Error(errString)
		return nil, errString
	}

	return apiPlayers, nil
}

// fetch executes the HTTP request to the given path.
func (c *CardGameClient) fetch(ctx context.Context, path string) (*http.Response, error) {
	url := fmt.Sprintf("%s%s", c.baseURL, path)
	req, err := http.NewRequestWithContext(ctx, "GET", url, nil)
	if err != nil {
		errString := fmt.Errorf("unable to create request to %s: %w", url, err)
		c.logger.Error(errString)
		return nil, errString
	}

	return c.httpClient.Do(req)
}
