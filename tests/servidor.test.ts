import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import type { Server } from "node:http";
import { criarServidor } from "../src/servidor.ts";

let server: Server;
let baseUrl = "";

before(async () => {
  server = criarServidor();
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  const addr = server.address();
  baseUrl = `http://127.0.0.1:${typeof addr === "object" && addr ? addr.port : 0}`;
});
after(() => server.close());

test("GET /api/health exact contract", async () => {
  const r = await fetch(`${baseUrl}/api/health`);
  assert.equal(r.status, 200);
  assert.deepEqual(await r.json(), { ok: true, agente: "ara1393", porta: 13930 });
});

test("GET /api/demo returns the fictional exploration", async () => {
  const r = await fetch(`${baseUrl}/api/demo`);
  const d = await r.json();
  assert.equal(d.summary.signalCount, 10);
  assert.equal(d.summary.referenceDate, "2026-12-17");
  assert.ok(d.curiosities.length > 0);
});

test("POST /api/explore explores user signals", async () => {
  const r = await fetch(`${baseUrl}/api/explore`, {
    method: "POST", headers: { "content-type": "application/json" },
    body: JSON.stringify({ signals: [
      { id: "A", label: "Repair hubs", theme: "community", strength: 3, novelty: 9, links: ["B"] },
      { id: "B", label: "Tool libraries", theme: "community", strength: 5, novelty: 6 },
    ]}),
  });
  assert.equal(r.status, 200);
  const d = await r.json();
  assert.equal(d.signals[0].id, "A");
  assert.equal(d.signals[0].weakSignal, true);
  assert.equal(d.summary.connectionCount, 1);
});

test("POST /api/explore rejects invalid JSON and invalid signals", async () => {
  const bad = await fetch(`${baseUrl}/api/explore`, { method: "POST", body: "{nope" });
  assert.equal(bad.status, 400);
  const bad2 = await fetch(`${baseUrl}/api/explore`, {
    method: "POST", headers: { "content-type": "application/json" },
    body: JSON.stringify({ signals: [{ id: "A", label: "x", strength: 99, novelty: 1 }] }),
  });
  assert.equal(bad2.status, 400);
});

test("GET / serves the trilingual page; unknown route 404s", async () => {
  const r = await fetch(`${baseUrl}/`);
  assert.equal(r.status, 200);
  const html = await r.text();
  assert.ok(html.includes("ARA 1393"));
  assert.ok(html.includes('data-lang="en"') && html.includes('data-lang="pt"') && html.includes('data-lang="es"'));
  const nf = await fetch(`${baseUrl}/nope`);
  assert.equal(nf.status, 404);
});
