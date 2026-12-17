// main.ts — CLI of ARA 1393, Explorer of Possible Futures
// (Explorador de Futuros Possíveis).
//
//   bin/ara1393 demo [--lang en|pt|es] [--json]
//   bin/ara1393 explore exemplo/sinais.json [--lang en|pt|es] [--json]
//   bin/ara1393 grafico [file.svg]
//   bin/ara1393 serve [--porta 13930]
//   bin/ara1393 --version

import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { explore, ErroFuturos } from "./futuros.ts";
import { executarDemo, relatorio } from "./demo.ts";
import type { Lang } from "./demo.ts";
import { gerarGrafico } from "./grafico.ts";
import { servir, PORTA_PADRAO, VERSAO } from "./servidor.ts";

export { VERSAO };

const AJUDA = `ARA 1393 · Explorer of Possible Futures ${VERSAO}
A weak-signal network for futures you are curious about — local and private.

Feed it signals (strength 0–10, novelty 0–10, links between them) and
it maps curiosity scores, weak signals, bridges, theme clusters and
curiosities in the network. It explores connections among signals you
provide: scenarios and signals are not predictions, and correlation
in the network proves neither cause nor future.

Usage:
  ./bin/ara1393 demo                          offline demo (fictional signals)
  ./bin/ara1393 demo --lang pt                demo report in Portuguese (en|pt|es)
  ./bin/ara1393 demo --json                   the same demo as JSON
  ./bin/ara1393 explore exemplo/sinais.json   explore signals from a JSON file
  ./bin/ara1393 explore file.json --json      full exploration as JSON
  ./bin/ara1393 grafico                       print assets/grafico.svg
  ./bin/ara1393 grafico out.svg               write the chart to out.svg
  ./bin/ara1393 serve                         network page at http://127.0.0.1:${PORTA_PADRAO}/
  ./bin/ara1393 --version                     version
  ./bin/ara1393 help                          this help

Input JSON: {"signals":[...]} (a bare array also works). Each signal:
  id, label, theme (optional, default "general"), strength (0–10),
  novelty (0–10), links (optional array of other signal ids; links to
  unknown ids are ignored and counted, never fatal).
`;

function opcao(args: string[], nome: string): string | undefined {
  const i = args.indexOf(nome);
  return i >= 0 ? args[i + 1] : undefined;
}

function langDe(args: string[]): Lang {
  const l = opcao(args, "--lang") ?? "en";
  if (l !== "en" && l !== "pt" && l !== "es")
    throw new ErroFuturos("--lang must be en, pt or es");
  return l;
}

export function main(argv: string[]): number {
  const [cmd, ...rest] = argv;
  try {
    if (cmd === "--version" || cmd === "-v" || cmd === "version") {
      console.log(`ara1393 ${VERSAO}`);
    } else if (cmd === undefined || cmd === "help" || cmd === "--help" || cmd === "-h") {
      console.log(AJUDA);
    } else if (cmd === "demo") {
      const demo = executarDemo();
      console.log(rest.includes("--json") ? JSON.stringify(demo, null, 2) : relatorio(demo, langDe(rest)).trimEnd());
    } else if (cmd === "explore" || cmd === "explorar") {
      const file = rest.find((a) => !a.startsWith("--") && a !== opcao(rest, "--lang"));
      if (!file) throw new ErroFuturos("usage: ara1393 explore <signals.json> [--lang en|pt|es] [--json]");
      let parsed: unknown;
      try { parsed = JSON.parse(readFileSync(file, "utf-8")); }
      catch (e) { throw new ErroFuturos(`could not read JSON from ${file}: ${(e as Error).message}`); }
      const result = explore(parsed);
      const titulo = { en: `analysis of ${file}`, pt: `análise de ${file}`, es: `análisis de ${file}` }[langDe(rest)];
      console.log(rest.includes("--json") ? JSON.stringify(result, null, 2) : relatorio(result, langDe(rest), titulo).trimEnd());
    } else if (cmd === "grafico") {
      const svg = gerarGrafico();
      const file = rest.find((a) => !a.startsWith("--"));
      if (file) { writeFileSync(file, svg); console.log(`wrote ${file}`); }
      else process.stdout.write(svg);
    } else if (cmd === "serve") {
      const porta = Number(opcao(rest, "--porta") ?? opcao(rest, "--port") ?? PORTA_PADRAO);
      if (!Number.isInteger(porta) || porta < 1 || porta > 65535)
        throw new ErroFuturos("--porta must be an integer 1..65535");
      servir(porta);
    } else {
      console.error(`unknown command: ${cmd}\n\n${AJUDA}`);
      return 2;
    }
    return 0;
  } catch (e) {
    console.error(`error: ${e instanceof Error ? e.message : String(e)}`);
    return 1;
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  process.exitCode = main(process.argv.slice(2));
}
