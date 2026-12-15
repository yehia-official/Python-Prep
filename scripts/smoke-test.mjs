#!/usr/bin/env node

import assert from "node:assert/strict";
import { setTimeout as delay } from "node:timers/promises";

const baseUrl = (process.env.SMOKE_TEST_URL || "http://127.0.0.1:3100").replace(/\/$/, "");
const routes = ["/", "/en", "/ar"];

async function waitForServer() {
  let lastError;

  for (let attempt = 0; attempt < 30; attempt += 1) {
    try {
      const response = await fetch(baseUrl, {
        redirect: "follow",
        signal: AbortSignal.timeout(5000),
      });

      if (response.ok) {
        return;
      }

      lastError = new Error(`Server returned HTTP ${response.status}`);
    } catch (error) {
      lastError = error;
    }

    await delay(1000);
  }

  throw new Error(`Production server did not become ready at ${baseUrl}: ${lastError}`);
}

await waitForServer();

for (const route of routes) {
  const url = new URL(route, `${baseUrl}/`);
  const response = await fetch(url, {
    redirect: "follow",
    signal: AbortSignal.timeout(10000),
  });

  assert.equal(response.status, 200, `${route} should return HTTP 200 (received ${response.status})`);
  assert.match(
    response.headers.get("content-type") || "",
    /text\/html/i,
    `${route} should return HTML`,
  );

  const html = await response.text();
  assert.ok(html.includes("<html"), `${route} should render an HTML document`);

  console.log(`PASS ${route} -> ${response.status}`);
}

console.log("Production smoke checks passed for the root, English, and Arabic routes.");
