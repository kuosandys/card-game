package app

import (
	"bytes"
	"context"
	"encoding/json"
	"io"
	"net/http"
	"net/http/httptest"
	"os"
	"testing"
	"time"

	"github.com/kuosandys/omnevo-card-game/backend/config"
	"github.com/kuosandys/omnevo-card-game/backend/internal/api"
	"github.com/kuosandys/omnevo-card-game/backend/logger"
)

// TestApp is an integration test for the whole app
func TestApp(t *testing.T) {
	testCases := []struct {
		name           string
		mockAPIHandler http.HandlerFunc
		query          string
		variables      map[string]interface{}
		expectedStatus int
		expectedBody   string
	}{
		{
			name: "fetches a list of players",
			mockAPIHandler: func(w http.ResponseWriter, r *http.Request) {
				players := []*api.ApiPlayer{
					{RealName: "Baymax", PlayerName: "baymax123", Asset: "bay"},
					{RealName: "Aardvark", PlayerName: "aardvark231", Asset: "aard"},
					{RealName: "Capybara", PlayerName: "capybara231", Asset: "capy"},
				}
				json.NewEncoder(w).Encode(players)
			},
			query: `
				query {
					players {
						id
						realName
						playerName
						asset
					}
				}
			`,
			variables:      nil,
			expectedStatus: http.StatusOK,
			expectedBody:   `{"data":{"players":[{"id":"1","realName":"Baymax","playerName":"baymax123","asset":"bay"},{"id":"2","realName":"Aardvark","playerName":"aardvark231","asset":"aard"},{"id":"3","realName":"Capybara","playerName":"capybara231","asset":"capy"}]}}`,
		},
		{
			name: "fetches an empty list of players without errors",
			mockAPIHandler: func(w http.ResponseWriter, r *http.Request) {
				json.NewEncoder(w).Encode([]*api.ApiPlayer{})
			},
			query: `
				query {
					players {
						id
						realName
						playerName
						asset
					}
				}
			`,
			variables:      nil,
			expectedStatus: http.StatusOK,
			expectedBody:   `{"data":{"players":[]}}`,
		},
		{
			name: "handles Card Game API errors",
			mockAPIHandler: func(w http.ResponseWriter, r *http.Request) {
				w.WriteHeader(http.StatusInternalServerError)
			},
			query: `
				query {
					players {
						id
						realName
						playerName
						asset
					}
				}
			`,
			variables:      nil,
			expectedStatus: http.StatusOK,
			expectedBody:   `{"errors":[{"message":"unable to fetch players: invalid response from Card Game API, status code 500","path":["players"]}],"data":null}`,
		},
		{
			name: "handles player submissions",
			mockAPIHandler: func(w http.ResponseWriter, r *http.Request) {
				/// TODO: Player submission is not implemented yet
				w.WriteHeader(http.StatusOK)
			},
			query: `
				mutation($input: PlayerInput!) {
					submitPlayer(input: $input) {
						id
						realName
						playerName
						asset
					}
				}
			`,
			variables: map[string]interface{}{
				"input": map[string]interface{}{
					"id":         "3",
					"realName":   "New Player",
					"playerName": "newPlayer123",
					"asset":      "new",
				},
			},
			expectedStatus: http.StatusOK,
			expectedBody:   `{"data":{"submitPlayer":{"id":"3","realName":"New Player","playerName":"newPlayer123","asset":"new"}}}`,
		},
		{
			name: "fetches a list of players with sorting",
			mockAPIHandler: func(w http.ResponseWriter, r *http.Request) {
				players := []*api.ApiPlayer{
					{RealName: "Baymax", PlayerName: "baymax123", Asset: "bay"},
					{RealName: "Aardvark", PlayerName: "aardvark231", Asset: "aard"},
					{RealName: "Capybara", PlayerName: "capybara231", Asset: "capy"},
				}
				json.NewEncoder(w).Encode(players)
			},
			query: `
				query($sort: PlayerSortInput) {
					players(sort: $sort) {
						id
						realName
						playerName
						asset
					}
				}
			`,
			variables: map[string]interface{}{
				"sort": map[string]interface{}{
					"sortBy":    "realName",
					"sortOrder": "DESC",
				},
			},
			expectedStatus: http.StatusOK,
			expectedBody:   `{"data":{"players":[{"id":"3","realName":"Capybara","playerName":"capybara231","asset":"capy"},{"id":"1","realName":"Baymax","playerName":"baymax123","asset":"bay"},{"id":"2","realName":"Aardvark","playerName":"aardvark231","asset":"aard"}]}}`,
		},
	}

	for _, tc := range testCases {
		t.Run(tc.name, func(t *testing.T) {
			// Mock Card Game API
			mockAPI := httptest.NewServer(tc.mockAPIHandler)
			defer mockAPI.Close()

			cfg := &config.Config{
				AllowedOrigins:    []string{"*"},
				CardGameAPI:       mockAPI.URL,
				HttpClientTimeout: 10 * time.Second,
				Port:              "8881",
			}

			testApp, err := NewApp(cfg, logger.NewLogger(os.Stdout))
			if err != nil {
				t.Fatalf("Error creating app: %v", err)
			}

			ctx, cancel := context.WithCancel(context.Background())
			defer cancel()

			// Start app in a goroutine and wait for it to be ready,
			// otherwise the test will start sending requests before it's ready
			ready := make(chan struct{})
			go func() {
				ready <- struct{}{}
				if err := testApp.Run(ctx); err != nil && err != http.ErrServerClosed {
					t.Errorf("Error running app: %v", err)
				}
			}()
			<-ready

			requestBody, err := json.Marshal(map[string]interface{}{
				"query":     tc.query,
				"variables": tc.variables,
			})
			if err != nil {
				t.Fatalf("Error marshalling request body: %v", err)
			}

			res, err := http.Post("http://localhost:8881/query", "application/json", bytes.NewBuffer(requestBody))
			if err != nil {
				t.Fatalf("Error sending request: %v", err)
			}
			defer res.Body.Close()

			if res.StatusCode != tc.expectedStatus {
				t.Errorf("Expected status code %d but got %d", tc.expectedStatus, res.StatusCode)
			}

			body, err := io.ReadAll(res.Body)
			if err != nil {
				t.Fatalf("Error reading response body: %v", err)
			}

			if string(body) != tc.expectedBody {
				t.Errorf("Expected body %s but got %s", tc.expectedBody, string(body))
			}
		})
	}
}
