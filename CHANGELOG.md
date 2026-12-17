# Changelog

## 1.0.0 — 2026-12-17

- First release: ARA 1393 Explorer of Possible Futures (Explorador de
  Futuros Possíveis), family 13xx Cultura, Memória & Futuro.
- Weak-signal network over signals you supply: curiosity score
  (35% strength + 65% novelty), degree, bands, weak signals
  (strength ≤ 4, novelty ≥ 7), bridges (degree ≥ 3), theme clusters,
  curiosities (top / weak-signal / bridge / cross-theme / isolated)
  and summary. Links to unknown ids are ignored and counted.
- CLI: `demo [--lang en|pt|es]`, `explore <signals.json>`, `grafico`,
  `serve`, `--version`.
- Local API on 127.0.0.1:13930 (`/api/health`, `/api/demo`,
  `POST /api/explore`) and a trilingual page (EN default, PT, ES)
  with a clickable signal-network graph and saved language preference.
- Deterministic demo (10 fictional signals, 2026-12-17) and chart.
