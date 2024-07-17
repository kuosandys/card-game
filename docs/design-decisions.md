# Design Decisions

This document outlines the key decisions made for the Omnevo Card Game MVP, keeping in mind the best practices mentioned in the exercise description.

As this was a take-home exercise for an interview, the focus was on implementing the core requirements while considering future extensibility. The [Future Considerations](#future-considerations) section mentions potential next steps to improve the application, which were not necessarily implemented. These act as "non-goals" for this exercise.

## Language and Library choices

- **React**: Chosen for its component-based architecture, which is suitable for building the described UI in a DRY manner. It's also familiar to the team's developers, making it quicker for them to add new features in the next iteration.

- **TypeScript**: Used to catch and reduce type-related errors at compile time. The types also serve as self-documenting code, making it easier to understand the codebase.

- **CSS Modules**: Used for styling to provide scoped CSS, and sufficient for MVP purposes (usually companies also have an existing UI component library/brand guidelines).

- **Apollo Client**: Chosen for its React SDK's hook-based API and built-in query caching capabilities, which makes it easy to implement UX patterns such as stale-while-revalidate.

- **Vite & Vitest**: Chosen as build tool and testing framework. They integrate well together, and provide a good DX with their speed. Vitest also has a similar API as Jest, making it quick to adopt.

- **Go**: Satisfies the exercise requirement for a non-JS/TS backend language. It was chosen for its simplicity, strong standard library, and built-in tools for formatting, linting, and static analysis.

- **gqlgen**: Used for GraphQL code generation in Go, making it easier to maintain a type-safe GraphQL API.

- **Viper**: Chosen for configuration management, allowing for easy handling of environment variables and configuration files.

## Organize code in layers around the domain (i.e. Player)

I chose to take a layered approach to organizing the application, with the Player domain at its core.

The backend is orgaized into 3 main layers:

1. Data access (Card Game API client): Handles data fetching from the Card Game API.
2. Business logic layer: Contains the Player Service, which encapsulates the business logic for the Player domain.
3. API (GraphQL server): Exposes the app as a GraphQL API.

Each layer maintains its own definition of the Player object, with mapping functions to translate between representations.

The frontend can also be organized into 3 main layers:

1. Data access (GraphQL API client): Handles data fetching from the backend.
2. Business logic layer: Handles functionality surrounding the Players feature.
3. UI layer: handles presentation and is business-logic agnostic.

This creates a clear separation of concerns and allows for modification of implementation without affecting other components. It also makes understanding the dependencies for each component simpler, and makes it easy to mock and test each layer in isolation.

This structure also helps developers in understanding what are core features and what are implementation details.

## Encapsulate external dependencies

Dependencies external to the app (e.g. external APIs, 3rd party packages) are encapsulated behind interfaces or abstraction layers. This reduces the surface area of external libraries to the application, and makes it easier to swap out dependencies if needed.

An example of this is the frontend's GraphQL client, which is encapsulated behind the `<ApiProvider />` API context provider and custom hooks. Switching to another GraphQL library would only require refactoring of these components.

## Use GraphQL for the API

GraphQL was chosen for its schema-driven approach, which makes it quick to see the app's core concerns. It also allows the use of code generation libraries in Go and TypeScript's ecosystem to maintain alignment between the frontend and backend codebases, ensuring type-safety across the components.

Additionally, GraphQL's ability to request only the required data fits well with the Backend for Frontend pattern's goal of reducing network calls from frontend to backend.

## Focus on UI accessibility

Accessibility was a core requirement of the task, and it prompted several decisions:

1. Accessibility testing is integrated into e2e testing with Cypress using axe-core, ensuring that accessibility requirements are met as part of the product's feature requirements.

2. Keyboard navigation is tested in the `Players` feature test, as an example of how accessibility requirements can be integrated into the development process and encoded into tests.

3. UI components are styled using CSS modules with design tokens for consistency. This allows semantic elements to be used for their intended purpose rather than chosen for styling.

4. The player details display uses a `<form>` element to provide better context for understanding the information and the "Submit" button, even though the form is not currently editable.

5. Controls are grouped logically with the elements they affect - in particular, the "Controls" section mentioned in the PO's rough sketch is modified in favour of placing players list sort controls with the player's list, and player submit button with the player details. This improves accessibility and UX by giving the user more context.

## Focus on testing features

The testing strategy focuses on core functionality with a high level of granularity. This gives us more confidence in the overall reliability of the application's features and is a better return on time compared to extensive unit testing.

Integration tests are added for both the backend and frontend, with the backend's main test focusing on how the app handles GraphQL API requests for Players data and the frontend's main test covering the Players feature.

E2E testing is performed using Cypress, with a mock API for the Card Game API to ensure consistent test results, and to not depend on external services we have no control over.

## Handle the unhappy paths

Handle errors and loadng states gracefully for good UX. In the frontend, GraphQL-realted errors are handled within custom hooks (currently this logs the error the console, but should be integrated with an error-reporting tool, e.g. Sentry, and notify the user, e.g. toast notifcations). Errors and loading states are also propogated to the UI, so that the user receives feedback regarding their actions. A high-level error boundary has also been added as a fallback for the UI.

The player details form currently also includes an example usage of a runtime type validation library (`io-ts`), demonstrating how user input should be verified for schema compliance.

Using Go for the backend makes it easy to handle errors, as the language requires explicit error handling. Basic logging has been added, and errors for critical operations (e.g. failed requests to Card Game API) are logged for visibility.

### Testing error scenarios

Error handling is tested throughout the application. Frontend integration tests, such as those for the Players component, include scenarios for handling API errors. This ensures that the UI correctly displays error states and messages.

End-to-end tests using Cypress cover error scenarios for key user flows. For instance, the Players Page test suite includes tests for handling errors in player fetching and submission. These tests verify that the application behaves correctly and provides appropriate feedback in error situations.

## Use a Makefile to expose common tasks

A Makefile is used to provide an easy way to run common commands for the project from the root directory. This approach improves developer experience by surfacing the most common tasks. While there are more sophisticated tools for managing multi-language codebases, the Makefile approach is sufficient for this small project.

## Prepare for collaboration

The project is set up with team collaboration in mind. This includes documenting common actions, folder structure, and development instructions, and generally writing code that is easy to understand and extend. As is the convention for many Go projects, comments are included for the core types and methods.

A pre-commit hook is configured to autmatically run linting and formatting. This gives the developers early feedback, and reduces the roundtrip of pushing code to a remote repository, only to have syntax- or type-related issues to be discovered during CI runs.

GitHub Actions are set up to run similar checks on pull requests, including linting, formatting, type checking, and tests for both frontend and backend code. These checks only run if the PR contains changes in the respective directories.

A pull request template is also provided to ensure developers provide the necessary context for their changes.

## Future Considerations

While the current implementation meets the MVP requirements, there are several areas for potential improvement in the next iteration:

### Automate build

A build pipeline can be configured with GitHub Actions (e.g. on pushed tag) to automatically build and push built artefacts to remote repositories.

### Caching API requests in the backend

Implementing caching for external API requests in the backend could significantly improve performance, especially for frequently accessed data that doesn't change often. This could be done within the application (e.g. with a library like `go-cache`) or a more robust cache layer if more components dependon the external API.

### Optimize card list UI performance

The current card list displays a fixed and limited number of cards. For larger datasets, introducing a virtualized list component or pagination would improve performance. Additionally, throttling user actions (e.g. user repeatedly clicking submit) could reduce unnecessary API calls.

### Use Storybook's a11y addon for accessibility testing

While the current implementation includes basic accessibility considerations, integrating Storybook's a11y addon could catch accessibility-related issues in common UI components. This should not replace manual accessibility testing but can act as a complement that could be run in CI.

### Improve logging

The current logging system is quite basic, and extending it would provide better insights into application behaviour and make debugging easier, especially in production environments. Log formats should be standardized with other projects in the organization to reduce cognitive overload, and to not implement a custom logger for each project.

### Improve documentation

The current documentation contains some markdown files, but for a fully-fledged project, this should ideally be a documentation website. UI components should also be documented with Storybook, and integrated with (or at least linked from) the documentation website.
