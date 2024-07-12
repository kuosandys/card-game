.PHONY: start-frontend start-backend

start-frontend:
	cd ./frontend && yarn && yarn dev

start-backend:
	cd ./backend && go run main.go
