import { test } from "node:test";
import assert from "node:assert/strict";
import { explore, curiosityOf, bandOf, ErroFuturos } from "../src/futuros.ts";
import { executarDemo, relatorio } from "../src/demo.ts";
import { gerarGrafico } from "../src/grafico.ts";

test("curiosity weighs novelty more than strength; bands", () => {
  assert.equal(curiosityOf(10, 10), 100);
  assert.equal(curiosityOf(0, 0), 0);
  assert.equal(curiosityOf(2, 9), 66); // quiet + novel
  assert.ok(curiosityOf(2, 9) > curiosityOf(9, 2));
  assert.equal(bandOf(80), "electric");
  assert.equal(bandOf(60), "bright");
  assert.equal(bandOf(40), "faint");
  assert.equal(bandOf(10), "dim");
});

test("degree, weak signal, bridge, isolated, clusters, summary", () => {
  const e = explore({ signals: [
    { id: "A", label: "Alpha", theme: "x", strength: 3, novelty: 9, links: ["B", "C", "D"] },
    { id: "B", label: "Beta", theme: "x", strength: 8, novelty: 4, links: ["A"] },
    { id: "C", label: "Gamma", theme: "y", strength: 5, novelty: 5 },
    { id: "D", label: "Delta", theme: "y", strength: 6, novelty: 6, links: ["A"] },
    { id: "E", label: "Alone", theme: "z", strength: 1, novelty: 2 },
  ]});
  const byId = Object.fromEntries(e.signals.map((s) => [s.id, s]));
  assert.equal(byId.A.degree, 3);
  assert.equal(byId.A.bridge, true);
  assert.equal(byId.A.weakSignal, true);
  assert.equal(byId.B.weakSignal, false);
  assert.equal(byId.E.isolated, true);
  assert.equal(e.summary.signalCount, 5);
  assert.equal(e.summary.connectionCount, 3);
  assert.equal(e.summary.clusterCount, 3);
  assert.equal(e.summary.weakSignalCount, 1);
  assert.equal(e.summary.topSignalId, "A");
  assert.equal(e.signals[0].id, "A"); // sorted by curiosity desc
  const curios = e.signals.map((s) => s.curiosity);
  assert.deepEqual(curios, [...curios].sort((a, b) => b - a));
  assert.ok(e.curiosities.some((c) => c.type === "weak-signal" && c.signalId === "A"));
  assert.ok(e.curiosities.some((c) => c.type === "cross-theme" && c.signalId === "A"));
  assert.ok(e.curiosities.some((c) => c.type === "isolated" && c.signalId === "E"));
  const clusterX = e.clusters.find((c) => c.theme === "x")!;
  assert.equal(clusterX.count, 2);
  assert.deepEqual(clusterX.signalIds, ["A", "B"]);
});

test("links to unknown ids, self-links and duplicates are ignored and counted", () => {
  const e = explore({ signals: [
    { id: "A", label: "Alpha", strength: 5, novelty: 5, links: ["B", "B", "A", "NOPE"] },
    { id: "B", label: "Beta", strength: 5, novelty: 5, links: ["A"] },
  ]});
  assert.equal(e.summary.connectionCount, 1);
  assert.equal(e.summary.ignoredLinks, 4); // dup B, self A, unknown NOPE, B->A repeats the pair
  assert.equal(e.signals.find((s) => s.id === "A")!.theme, "general");
});

test("validation errors are clear", () => {
  assert.throws(() => explore({ signals: [] }), ErroFuturos);
  assert.throws(() => explore({}), /at least one signal/);
  assert.throws(() => explore(null), ErroFuturos);
  assert.throws(() => explore({ signals: [{ label: "x", strength: 1, novelty: 1 }] }), /id is required/);
  assert.throws(() => explore({ signals: [{ id: "A", strength: 1, novelty: 1 }] }), /label is required/);
  assert.throws(() => explore({ signals: [{ id: "A", label: "x", strength: 11, novelty: 1 }] }), /strength must be/);
  assert.throws(() => explore({ signals: [{ id: "A", label: "x", strength: 1, novelty: -1 }] }), /novelty must be/);
  assert.throws(() => explore({ signals: [
    { id: "A", label: "x", strength: 1, novelty: 1 },
    { id: "A", label: "y", strength: 1, novelty: 1 },
  ]}), /duplicate signal id/);
  assert.throws(() => explore({ signals: [{ id: "A", label: "x", strength: 1, novelty: 1, links: "B" }] }), /links must be/);
});

test("bare array input also works", () => {
  const e = explore([{ id: "A", label: "Alpha", strength: 5, novelty: 5 }]);
  assert.equal(e.summary.signalCount, 1);
});

test("demo is deterministic, fictional, dated 2026-12-17", () => {
  const a = executarDemo(), b = executarDemo();
  assert.deepEqual(a, b);
  assert.equal(a.summary.referenceDate, "2026-12-17");
  assert.equal(a.summary.signalCount, 10);
  assert.ok(a.summary.weakSignalCount >= 3);
  assert.ok(a.summary.bridgeCount >= 1);
  const en = relatorio(a, "en"), pt = relatorio(a, "pt"), es = relatorio(a, "es");
  assert.ok(en.includes("not predictions"));
  assert.ok(pt.includes("não são previsões"));
  assert.ok(es.includes("no son predicciones"));
});

test("grafico is deterministic SVG with curiosity bars", () => {
  const g1 = gerarGrafico(), g2 = gerarGrafico();
  assert.equal(g1, g2);
  assert.ok(g1.startsWith("<svg"));
  assert.ok(g1.includes("ARA 1393"));
  assert.ok(g1.includes("weak signal"));
});
