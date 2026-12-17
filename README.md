# ARA 1393 · Explorer of Possible Futures

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![ARA 1393 demo](assets/demo.gif)

<img src="assets/logo.svg" alt="ARA 1393 logo" width="120">

> **Quiet signals, loud curiosities.** A local weak-signal network that
> discovers connections and curiosities among futures you are watching —
> in English, Portuguese and Spanish.

ARA 1393 (Explorador de Futuros Possíveis) takes **signals you supply** —
each with a strength (0–10, how loud it already is), a novelty (0–10, how
surprising it is), a theme and links to other signals — and maps the
network: a **curiosity score** per signal (35% strength + 65% novelty, so
quiet-but-strange beats loud-but-obvious), its **degree** (valid
connections), its **band** (electric / bright / faint / dim), **weak
signals** (strength ≤ 4 and novelty ≥ 7), **bridges** (degree ≥ 3),
**theme clusters** and a list of **curiosities** found in the network.
Everything runs on your machine: no account, no telemetry, no external
network, zero dependencies.

![ARA 1393 dashboard](assets/print.png)

## Demo (real output, fictional signals)

```console
$ ./bin/ara1393 demo
ARA 1393 Explorer of Possible Futures — demo (fictional signals) (2026-12-17)
Signals: 10 · Connections: 11 · Theme clusters: 5
Weak signals: 6 · Bridges: 3 · Average curiosity: 61.6/100

Signals ranked by curiosity (curiosity / degree / band):
  S4   Night markets as transit hubs           69/100  deg 2  bright   [cities]  (weak signal)
  S10  Intergenerational skill swaps           66/100  deg 2  bright   [community]  (weak signal)
  S2   Neighborhood battery sharing            66/100  deg 3  bright   [energy]  (weak signal, bridge)
  S5   Vertical farms in parking garages       63/100  deg 2  bright   [food]
  S8   Repair cafés as job training            63/100  deg 3  bright   [work]  (weak signal, bridge)
  S3   15-minute micro-cities                  60/100  deg 3  bright   [cities]  (bridge)
  ...
```

The demo is deterministic and offline: 10 fictional signals, reference
date 2026-12-17. Try `./bin/ara1393 demo --lang pt` or `--lang es`.

![Curiosity per signal](assets/grafico.svg)

## How to run

Requires Node.js 22+ (native TypeScript type stripping). No install step.

```bash
./bin/ara1393 demo                          # offline demo (fictional signals)
./bin/ara1393 demo --lang pt                # report in Portuguese (en|pt|es)
./bin/ara1393 demo --json                   # the same demo as JSON
./bin/ara1393 explore exemplo/sinais.json   # explore your own signals
./bin/ara1393 grafico                       # print the SVG chart (or: grafico out.svg)
./bin/ara1393 serve                         # web page at http://127.0.0.1:13930/
./bin/ara1393 --version
```

The web page is fully trilingual: **English by default**, with a visible
EN/PT/ES selector whose choice is saved in `localStorage`
(`ara1393-lang`). The hero is a clickable signal-network graph — click a
node and its neighbours light up — plus big-number summary cards, the
curiosities list, the ranked signals and a form to explore your own JSON.

### Input format

```json
{"signals":[
  {"id":"A","label":"Community repair hubs","theme":"community",
   "strength":3,"novelty":8,"links":["B","C"]},
  {"id":"B","label":"Shared tool libraries","theme":"community",
   "strength":4,"novelty":7,"links":["A"]}
]}
```

`id` and `label` are required and ids must be unique; `strength` and
`novelty` must be numbers from 0 to 10; `theme` is optional (default
`"general"`); `links` is optional. **Links to ids that do not exist are
ignored and counted** (`summary.ignoredLinks`), never fatal — the same
goes for self-links and duplicates. Invalid input fails with a clear
error message.

## API (local only, 127.0.0.1:13930)

| Route | What it returns |
|---|---|
| `GET /` | Trilingual network page (EN/PT/ES) |
| `GET /api/health` | `{"ok":true,"agente":"ara1393","porta":13930}` |
| `GET /api/demo` | The fictional demo exploration as JSON |
| `POST /api/explore` | Body `{"signals":[...]}` → full exploration JSON (400 on invalid input) |

## Tests

```bash
make test    # node --test tests/*.test.ts
make check   # tests + deterministic grafico.svg diff + demo + example
```

Tests cover the core math (curiosity, degree, weak signals, bridges,
clusters, ignored links), validation errors, the deterministic chart,
the three i18n dictionaries (identical key sets), the three READMEs and
the HTTP server (health, demo, POST explore).

## Privacy

Local and private by design: the server binds only to `127.0.0.1:13930`,
there are no external requests, no CDN, no telemetry and no dependencies.
Your signals never leave your machine.

## Honest limits

This explores connections among signals **you provide**. Scenarios and
signals are **not predictions**; correlation in the network proves
neither cause nor future. The curiosity score is a simple, transparent
heuristic (35% strength + 65% novelty) meant to spark questions, not to
rank what will actually happen. The demo signals are fictional.

## License

MIT — Copyright (c) 2026 allyxzs. See [LICENSE](LICENSE).
