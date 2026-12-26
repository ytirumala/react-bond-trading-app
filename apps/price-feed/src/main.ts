#!/usr/bin/env tsx
// @nx-target-name: serve
import { createServer } from 'node:http';

const port = Number(process.env.PORT ?? 4000);

// Placeholder service: the WebSocket price stream is added on Day 8 of the plan.
const server = createServer((req, res) => {
  if (req.url === '/health') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ status: 'ok' }));
    return;
  }
  res.writeHead(404).end();
});

server.listen(port, () => {
  console.log(`price-feed listening on http://localhost:${port}`);
});
