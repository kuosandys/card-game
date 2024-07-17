include .env
export

FRONTEND_PORT ?= 3000
FRONTEND_URL ?= http://localhost:$(FRONTEND_PORT)
BACKEND_PORT ?= 8080
BACKEND_URL ?= http://localhost:$(BACKEND_PORT)
CARD_GAME_API ?= https://opensource.aoe.com/the-card-game-data

.PHONY: dev-frontend dev-backend start build build-frontend build-backend cypress generate

start:
	make build-backend &
	make build-frontend

dev-frontend:
	cd ./frontend && yarn && PORT=$(FRONTEND_PORT) VITE_BACKEND_URL=$(BACKEND_URL) yarn dev

dev-backend:
	cd ./backend && go get . && CARD_GAME_API=$(CARD_GAME_API) FRONTEND_URL=$(FRONTEND_URL) PORT=$(BACKEND_PORT) go run main.go

build-frontend:
	cd ./frontend && VITE_BACKEND_URL=$(BACKEND_URL) yarn build && npx serve -s dist -l $(FRONTEND_PORT)

build-backend:
	cd ./backend && go build -o ./bin/server && CARD_GAME_API=$(CARD_GAME_API) FRONTEND_URL=$(FRONTEND_URL) PORT=$(BACKEND_PORT) ./bin/server

cypress:
	cd ./cypress && yarn start

generate:
	make generate-backend
	make generate-frontend

generate-backend:
	cd ./backend && go generate

generate-frontend:
	cd ./frontend && yarn generate

test-frontend:
	cd ./frontend && yarn test

test-backend:
	cd ./backend && go test -v ./...
	