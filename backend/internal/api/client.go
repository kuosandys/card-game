package api

import (
	"context"
	"encoding/json"
	"fmt"
	"net/http"
	"time"
)

const (
	PLAYERS_ENDPOINT = "/player.json"
)

// CardGameClient is a client for interacting with the Card Game API.
type CardGameClient struct {
	baseURL    string
	httpClient *http.Client
}

// NewCardGameClient creates a new CardGameClient with base URL and timeout configured.
func NewCardGameClient(baseURL string, httpClientTimeout time.Duration) *CardGameClient {
	return &CardGameClient{
		baseURL: baseURL,
		httpClient: &http.Client{
			Timeout: httpClientTimeout,
		},
	}
}

// FetchPlayers fetches a list of players.
func (c *CardGameClient) FetchPlayers(ctx context.Context) ([]*ApiPlayer, error) {
	res, err := c.fetch(ctx, PLAYERS_ENDPOINT)
	if err != nil {
		return nil, fmt.Errorf("unable to fetching players: %w", err)
	}
	defer res.Body.Close()

	if res.StatusCode != http.StatusOK {
		return nil, fmt.Errorf("invalid response from Card Game API, status code %d", res.StatusCode)
	}

	var apiPlayers []*ApiPlayer
	err = json.NewDecoder(res.Body).Decode(&apiPlayers)
	if err != nil {
		return nil, fmt.Errorf("unable to decode response: %w", err)
	}

	return apiPlayers, nil
}

// fetch executes the HTTP request to the given path.
func (c *CardGameClient) fetch(ctx context.Context, path string) (*http.Response, error) {
	url := fmt.Sprintf("%s%s", c.baseURL, path)
	req, err := http.NewRequestWithContext(ctx, "GET", url, nil)
	if err != nil {
		return nil, fmt.Errorf("unable to create request to %s: %w", url, err)
	}

	return c.httpClient.Do(req)
}
