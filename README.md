# SpaceX Explorer

Angular application for browsing SpaceX launches from a local mock. It uses Angular Material for the interface and NgRx for launch loading and favorites state.

## Requirements

- Node.js 22+
- npm 11+
- Docker (optional)

## Run locally

```bash
npm ci
npm start
```

Open `http://localhost:4200`.

## Quality commands

```bash
npm test -- --watch=false
npm run build
```

The production build is written to `dist/spaceX_kata/browser`.

## Run with Docker

Build the production image:

```bash
docker build -t spacex-explorer .
```

Run the container:

```bash
docker run --rm -p 8080:80 spacex-explorer
```

Open `http://localhost:8080`.

## Features

- Search past launches from `public/launches.json`.
- Launch details at `/launch/:id`.
- Favorites shared between the list and details views during navigation.
- NgRx actions, effects, reducers, and memoized selectors.
