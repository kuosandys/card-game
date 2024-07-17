# Project Structure

## Overview

```mermaid
%%{init: {'theme': 'base', 'themeVariables': { 'primaryColor': '#ffffff', 'primaryTextColor': '#000000', 'primaryBorderColor': '#000000', 'lineColor': '#000000', 'secondaryColor': '#f4f4f4', 'tertiaryColor': '#e0e0e0'}}}%%

graph TB
    subgraph Frontend[React App]
        Apollo[Apollo Client]
        Players[Players Component]
        UI[UI Components]
    end

    subgraph Backend[Go Server]
        GraphQL[GraphQL Server]
        PlayerService[Player Service]
        CardGameClient[Card Game API Client]
    end

    subgraph External
        CardGameAPI[Card Game API]
    end

    Apollo --> Players
    Players --> UI
    Apollo <--> GraphQL
    GraphQL --> PlayerService
    PlayerService --> CardGameClient
    CardGameClient <--> CardGameAPI

    classDef default fill:#ffffff,stroke:#000000,stroke-width:2px;
    classDef external fill:#f4f4f4,stroke:#000000,stroke-width:2px;

    class Apollo,Players,UI,GraphQL,PlayerService,CardGameClient default;
    class CardGameAPI external;
```

## Folder Structure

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
