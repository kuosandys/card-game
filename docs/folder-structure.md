# Folder Structure

## Overview

```
omnevo-card-game/
├── backend/
├── cypress/
├── docs/
└── frontend/
```

## `backend/`

Contains the Go backend application, which is a GraphQL API.

```
backend/
├── app/
├── config/
├── internal/
│ ├── api/
│ ├── graphql/
├── logger/
├── player/
└── schema/
```

- `app/`: contains the main application setup
- `config/`: config loading and management
- `internal/`: packages that are specific to this application and not intended for external use
- `internal/api/`: handles communication with external APIs, e.g. the Card Game API
- `internal/graphql/`: GraphQL-related code, including resolvers and generated code
- `logger/`: logging utilities and configurations are stored in this directory.
- `player/`: contains the core business logic for the Player domain
- `schema/`: contains the GraphQL schema definition.

## `cypress/`

Contains e2e tests using Cypress, includes a mock server for the Card Game API.

## `docs/`

Contains some basic documentation for the applicaiton in the form of README files - to be expanded upon in future iterations.

## `frontend/`

Contains the React frontend web UI applcation.

```
frontend/
├── src/
│   ├── api/
│   ├── app/
│   ├── errors/
│   ├── pages/
│   ├── player/
│   └── ui/
└── public/
```

- `api/`: API-related code, including the GraphQL client setup and custom hooks for data fetching
- `app/`: contains the main App component and other app-wide configurations (e.g. routing).
- `errors/`: error handling utilities
- `pages/`: contains top-level page components
- `player/`: contains components and hooks specific to the Player domain
- `ui/`: reusable UI components and styles
- `public/`: static assets that are served directly by the web server
