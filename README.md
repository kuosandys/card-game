# Omnevo Card Game

This application is a web-based UI that displays information about players in a card game. It contains a frontend web application and a backend for frontend (BFF) service, using GraphQL for communication.

![The Card Game UI](./the-card-game.png)

> [!NOTE]
> tl;dr: `make start` will build the app and start the backend and frontend servers. The UI can then be accessed at [http://localhost:3000](http://localhost:3000).
> For a list of key decisions made in this project, please refer to the [Design Decisions](./docs/design-decisions.md) document.

## Table of Contents

- [Getting Started](#getting-started)
- [Project Structure](#project-structure)
- [Development](#development)
- [Testing](#testing)
- [Production Build](#production-build)
- [Contributing](#contributing)

## Gettting Started

Please ensure that the following are installed:

- Node.js 18.20.0 (lts/hydrogen)
- Yarn 1.22.0
- Go 1.21.0

Additionally, the Makefile `make start` command uses the [`serve`](https://www.npmjs.com/package/serve) package to serve the built frontend application. Please ensure that you have it installed.

The application uses environment variables to configure the backend and frontend. Please see the `.env.example` file in the root of the repo for configuration options, and duplicate its contents to an `.env` file with the desired values.

Please note that the `make` commands below are to be executed from the root directory.

## Project Structure

The rest of this document includes commands for common tasks. For more information regarding project and folder structure, please see the [Project Structure document](./docs/project-structure.md).

## Development

### Frontend

The frontend application is built using React with TypeScript, and uses Vite as the build tool and dev server.

Other key libraries used:

- Apollo Client for GraphQL
- CSS Modules for styling
- io-ts for runtime type checking
- Vitest for testing

To start the frontend application in dev mode:

```
make dev-frontend
```

The frontend appliaction uses Vite and live-reloading is enabled by default.

### Backend

The backend application is built using Go, and serves as a Backend for Frontend (BFF) service. It uses GraphQL for the API.

Key libraries used:

- gqlgen for GraphQL code generation
- Viper for config loading

To start the backend application:

```
make dev-backend
```

The backend application currently requires restarting the application to pick up changes to the code.

### GraphQL schema

The GraphQL schema is used to generate both frontend and backend code, using Apollo Codegen and gqlgen respectively. The schema is defined in [this file](`./backend/schema/schema.graphqls`).

To generate the frontend and backend code from the schema:

```
make generate
```

## Testing

### Frontend

The frontend uses Vitest and React Testing Library for testing.

To run all frontend tests in watch mode:

```
make test-frontend
```

### Backend

The backend uses Go's built-in testing package.

To run all backend tests:

```
make test-backend
```

### E2E Testing

E2E tests are done with Cypress, and uses a [test server](./cypress/mockCardGameAPI.js) to mock the Card Game API.

To open Cypress and view the test specs:

```
make cypress
```

This also starts up the mock API server and the frontend and backend applications in production mode.

## Production Build

Dockerfiles are included for both the frontend and backend, and a `docker-compose.yml` file is included to run the full-stack application. These can also be used to build the application with CI.

To build and start the docker containers:

```
docker-compose up --build
```

The application can be viewed at [http://localhost:3000](http://localhost:3000).

## Folder Structure

More information regarding how the project is organized can be found in the [Folder Structure document](./docs/folder-structure.md).

## Contributing

### Committing your changes

This project uses [semantic commit messages](https://gist.github.com/joshbuchea/6f47e86d2510bce28f8e7f42ae84c716) to provide a unified commit message format.

This project uses a pre-commit hook to ensure coding standards are enforced. It runs linting, formatting, and type-checking.

Please install dependenies for the hook from the root directory:

```
yarn install
```

### Opening a pull request

GitHub Actions are configured to run on pull requests opened to the `main` branch. The checks include linting, formatting, and type-checking, and are only run if the PR contains changes in the respective directories (frontend or backend).

Please include details for your pull request message using the provided template.
