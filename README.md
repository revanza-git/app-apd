# Simedis (app-apd)

This project is built with [Vite](https://vite.dev/) (it was originally bootstrapped with Create React App).

## About

Advanced form with react-redux.

## Requirements

Node.js 20.19+ or 22.12+ and Yarn 1.

## Available Scripts

In the project directory, you can run:

### `yarn dev`

Runs the app in development mode.
Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

The page will reload if you make edits.

### `yarn build`

Builds the app for production to the `build` folder.

### `yarn preview`

Serves the production build from the `build` folder locally, for checking a build before deploying.

### `yarn start`

Serves the production build from the `build` folder with [`serve`](https://github.com/vercel/serve) (listens on `$PORT`, default 3000). Run `yarn build` first.

## Environment variables

API endpoints are configured in `.env` as `REACT_APP_*` variables (values may reference other variables, e.g. `$SERVER_URL`). They are read at build time and remain available in the code as `process.env.REACT_APP_*` (see `vite.config.js`).

## Docker

`docker compose up --build` builds the app and serves the `build` folder with nginx on port 20003 (see `Dockerfile` and `nginx/nginx.conf`).
