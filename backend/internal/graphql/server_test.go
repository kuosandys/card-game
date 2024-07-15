package graphql

import (
	"bytes"
	"context"
	"encoding/json"
	"errors"
	"net/http"
	"net/http/httptest"
	"reflect"
	"testing"

	"github.com/99designs/gqlgen/graphql/handler"
	"github.com/kuosandys/omnevo-card-game/backend/internal/graphql/model"
	"github.com/kuosandys/omnevo-card-game/backend/player"
)

func TestPlayerResolvers_Players(t *testing.T) {
	testCases := []struct {
		name           string
		mockPlayers    []*player.Player
		mockError      error
		sortInput      *model.PlayerSortInput
		expectedResult string
		expectError    bool
	}{
		{
			name: "successfully fetches players",
			mockPlayers: []*player.Player{
				{ID: "1", RealName: "Baymax", PlayerName: "baymax123", Asset: "bay"},
				{ID: "2", RealName: "Capybara", PlayerName: "capybara231", Asset: "capy"},
			},
			mockError: nil,
			sortInput: nil,
			expectedResult: `{
                "data": {
                    "players": [
                        {"id": "1", "realName": "Baymax", "playerName": "baymax123", "asset": "bay"},
                        {"id": "2", "realName": "Capybara", "playerName": "capybara231", "asset": "capy"}
                    ]
                }
            }`,
			expectError: false,
		},
		{
			name:           "handles server error",
			mockPlayers:    nil,
			mockError:      errors.New("server error"),
			sortInput:      nil,
			expectedResult: "",
			expectError:    true,
		},
	}

	for _, tc := range testCases {
		t.Run(tc.name, func(t *testing.T) {
			mockPlayerService := &player.MockPlayerService{
				GetPlayersFn: func(ctx context.Context, sortBy *string, sortOrder *player.SortOrder) ([]*player.Player, error) {
					return tc.mockPlayers, tc.mockError
				},
			}

			resolver := &Resolver{PlayerService: mockPlayerService}
			server := handler.NewDefaultServer(NewExecutableSchema(Config{Resolvers: resolver}))

			query := `
            query {
                players {
                    id
                    realName
                    playerName
                    asset
                }
            }
        `

			requestBody, _ := json.Marshal(map[string]interface{}{
				"query": query,
			})

			resp := httptest.NewRecorder()
			req := httptest.NewRequest("POST", "/query", bytes.NewBuffer(requestBody))
			req.Header.Set("Content-Type", "application/json")
			server.ServeHTTP(resp, req)

			if tc.expectError {
				if resp.Code != http.StatusOK {
					t.Errorf("Expected error status code but got %d", resp.Code)
				}
				var result map[string]interface{}
				err := json.Unmarshal(resp.Body.Bytes(), &result)
				if err != nil {
					t.Fatalf("Error parsing response: %v", err)
				}
				if result["errors"] == nil {
					t.Errorf("Expected errors in response, got none")
				}
			} else {
				if resp.Code != http.StatusOK {
					t.Errorf("Expected status code 200 but got %d", resp.Code)
				}
				if !isJSONEqual(t, resp.Body.String(), tc.expectedResult) {
					t.Errorf("Expected result %s but got %s", tc.expectedResult, resp.Body.String())
				}
			}
		})
	}
}

func TestPlayerResolver_SubmitPlayer(t *testing.T) {
	testCases := []struct {
		name           string
		inputPlayer    model.PlayerInput
		mockError      error
		expectedResult string
		expectError    bool
	}{
		{
			name: "handles player submission",
			inputPlayer: model.PlayerInput{
				RealName:   "Aardvark",
				PlayerName: "aardvark123",
				Asset:      "woof",
			},
			mockError: nil,
			expectedResult: `{
                "data": {
                    "submitPlayer": {
                        "id": "1",
                        "realName": "Aardvark",
                        "playerName": "aardvark123",
                        "asset": "woof"
                    }
                }
            }`,
			expectError: false,
		},
		{
			name: "handles submission errors",
			inputPlayer: model.PlayerInput{
				RealName:   "Oops",
				PlayerName: "oops123",
				Asset:      "oops",
			},
			mockError:      errors.New("submission failed"),
			expectedResult: "",
			expectError:    true,
		},
	}

	for _, tc := range testCases {
		t.Run(tc.name, func(t *testing.T) {
			mockPlayerService := &player.MockPlayerService{
				SubmitPlayerFn: func(ctx context.Context, p *player.Player) (*player.Player, error) {
					if tc.mockError != nil {
						return nil, tc.mockError
					}
					return &player.Player{
						ID:         "1",
						RealName:   p.RealName,
						PlayerName: p.PlayerName,
						Asset:      p.Asset,
					}, nil
				},
			}

			resolver := &Resolver{PlayerService: mockPlayerService}
			server := handler.NewDefaultServer(NewExecutableSchema(Config{Resolvers: resolver}))

			mutation := `
                mutation($input: PlayerInput!) {
                    submitPlayer(input: $input) {
                        id
                        realName
                        playerName
                        asset
                    }
                }
            `

			variables := map[string]interface{}{
				"input": tc.inputPlayer,
			}

			requestBody, _ := json.Marshal(map[string]interface{}{
				"query":     mutation,
				"variables": variables,
			})

			resp := httptest.NewRecorder()
			req := httptest.NewRequest("POST", "/query", bytes.NewBuffer(requestBody))
			req.Header.Set("Content-Type", "application/json")
			server.ServeHTTP(resp, req)

			if tc.expectError {
				if resp.Code != http.StatusOK {
					t.Errorf("Expected error status code but got %d", resp.Code)
				}
				var result map[string]interface{}
				err := json.Unmarshal(resp.Body.Bytes(), &result)
				if err != nil {
					t.Fatalf("Error parsing response: %v", err)
				}
				if result["errors"] == nil {
					t.Errorf("Expected errors in response but got none")
				}
			} else {
				if resp.Code != http.StatusOK {
					t.Errorf("Expected status code 200 but got %d", resp.Code)
				}
				if !isJSONEqual(t, resp.Body.String(), tc.expectedResult) {
					t.Errorf("Expected result %s but got %s", tc.expectedResult, resp.Body.String())
				}
			}
		})
	}
}

func isJSONEqual(t *testing.T, a, b string) bool {
	var j1, j2 interface{}
	if err := json.Unmarshal([]byte(a), &j1); err != nil {
		t.Fatalf("Error parsing first JSON %v", err)
	}
	if err := json.Unmarshal([]byte(b), &j2); err != nil {
		t.Fatalf("Error parsing second JSON %v", err)
	}
	return reflect.DeepEqual(j1, j2)
}
