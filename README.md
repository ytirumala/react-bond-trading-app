# react-bond-trading-app

A bond trading app in React: log in, search bond offerings, see results in a
table, and buy or sell through an order ticket.

This is a portfolio project. It uses sample data and does no real trading.

## Status

Day 1 of 20: Nx workspace with two starter apps. The features above are planned,
not built yet.

## Workspace

| Path              | What it is                                                       |
| ----------------- | ---------------------------------------------------------------- |
| `apps/web`        | Next.js + React + TypeScript web app                             |
| `apps/price-feed` | Node.js service that will stream simulated prices over WebSocket |

## Getting started

Requires Node.js 22 or later.

```sh
npm install
npm run dev:web         # http://localhost:3000
npm run dev:price-feed  # http://localhost:4000/health
```

## Other commands

```sh
npm run build      # build both apps
npm run typecheck  # type-check both apps
npx nx graph       # view the project graph
```
