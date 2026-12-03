# Space Hopper

A small browser platform game built with Phaser 3, JavaScript, and Vite.

## Run locally

```bash
npm install
npm run dev
```

Create a production frontend build:

```bash
npm run build
npm run preview
```

## Project structure

- `src/` — Phaser game client
- `server/` — Express API prototype
- `docs/` — deployment and ArvanCloud setup notes

## Deployment notes

GitHub Pages can host the static frontend only. The Express API is not executed by GitHub Pages and must be deployed separately to a compatible backend platform. Configure the API endpoint for the deployed environment before enabling server-backed score submission or leaderboard features.

The ArvanCloud MCP setup guide is in `docs/ARVANCLOUD_MCP_SETUP.md`. MCP is a development-agent integration; it is not the game's runtime API connection.

## Status

This repository contains the Space Hopper game project. Backend security, persistent sessions, replay validation, rate limiting, and production database integration require deployment-specific configuration before public competition use.
