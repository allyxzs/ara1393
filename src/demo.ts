// demo.ts — deterministic offline demo: 10 fictional signals, fixed
// reference date. Also renders the plain-text report in EN/PT/ES.
import { explore } from "./futuros.ts";
import type { Exploration, SignalInput } from "./futuros.ts";

export const DATA_REFERENCIA = "2026-12-17";
export type Lang = "en" | "pt" | "es";

export const SINAIS_DEMO: SignalInput[] = [
  { id: "S1", label: "Rooftop solar cooperatives", theme: "energy", strength: 7, novelty: 5, links: ["S2", "S5"] },
  { id: "S2", label: "Neighborhood battery sharing", theme: "energy", strength: 4, novelty: 8, links: ["S1", "S3", "S7"] },
  { id: "S3", label: "15-minute micro-cities", theme: "cities", strength: 6, novelty: 6, links: ["S2", "S4", "S9"] },
  { id: "S4", label: "Night markets as transit hubs", theme: "cities", strength: 3, novelty: 9, links: ["S3", "S8"] },
  { id: "S5", label: "Vertical farms in parking garages", theme: "food", strength: 5, novelty: 7, links: ["S1", "S6"] },
  { id: "S6", label: "Seed libraries in public libraries", theme: "food", strength: 2, novelty: 8, links: ["S5", "S10"] },
  { id: "S7", label: "Four-day weeks in logistics", theme: "work", strength: 6, novelty: 5, links: ["S2", "S8"] },
  { id: "S8", label: "Repair cafés as job training", theme: "work", strength: 3, novelty: 8, links: ["S4", "S7", "S10"] },
  { id: "S9", label: "Heat-refuge bus stops", theme: "cities", strength: 4, novelty: 7, links: ["S3"] },
  { id: "S10", label: "Intergenerational skill swaps", theme: "community", strength: 2, novelty: 9, links: ["S6", "S8"] },
];

export function executarDemo(): Exploration {
  return explore({ signals: SINAIS_DEMO }, DATA_REFERENCIA);
}

const TEXTOS: Record<Lang, Record<string, string>> = {
  en: {
    title: "ARA 1393 Explorer of Possible Futures",
    demo: "demo (fictional signals)", analysis: "analysis",
    signals: "Signals", connections: "Connections", clusters: "Theme clusters",
    weak: "Weak signals", bridges: "Bridges", avg: "Average curiosity",
    ranked: "Signals ranked by curiosity (curiosity / degree / band):",
    weakTag: "weak signal", bridgeTag: "bridge", isolatedTag: "isolated",
    curiosities: "Curiosities found:",
    note: "Note: this explores connections among signals you provide.\nScenarios and signals are not predictions; correlation in the\nnetwork proves neither cause nor future.",
  },
  pt: {
    title: "ARA 1393 Explorador de Futuros Possíveis",
    demo: "demo (sinais fictícios)", analysis: "análise",
    signals: "Sinais", connections: "Conexões", clusters: "Clusters de temas",
    weak: "Sinais fracos", bridges: "Pontes", avg: "Curiosidade média",
    ranked: "Sinais ordenados por curiosidade (curiosidade / grau / banda):",
    weakTag: "sinal fraco", bridgeTag: "ponte", isolatedTag: "isolado",
    curiosities: "Curiosidades encontradas:",
    note: "Nota: isto explora conexões entre sinais que você fornece.\nCenários e sinais não são previsões; correlação na rede não\nprova causa nem futuro.",
  },
  es: {
    title: "ARA 1393 Explorador de Futuros Posibles",
    demo: "demo (señales ficticias)", analysis: "análisis",
    signals: "Señales", connections: "Conexiones", clusters: "Clústeres de temas",
    weak: "Señales débiles", bridges: "Puentes", avg: "Curiosidad media",
    ranked: "Señales ordenadas por curiosidad (curiosidad / grado / banda):",
    weakTag: "señal débil", bridgeTag: "puente", isolatedTag: "aislada",
    curiosities: "Curiosidades encontradas:",
    note: "Nota: esto explora conexiones entre señales que tú aportas.\nLos escenarios y las señales no son predicciones; la correlación\nen la red no prueba causa ni futuro.",
  },
};

export function relatorio(e: Exploration = executarDemo(), lang: Lang = "en", titulo?: string): string {
  const t = TEXTOS[lang];
  const s = e.summary;
  const lines = [
    `${t.title} — ${titulo ?? t.demo} (${s.referenceDate})`,
    `${t.signals}: ${s.signalCount} · ${t.connections}: ${s.connectionCount} · ${t.clusters}: ${s.clusterCount}`,
    `${t.weak}: ${s.weakSignalCount} · ${t.bridges}: ${s.bridgeCount} · ${t.avg}: ${s.averageCuriosity}/100`,
    "",
    t.ranked,
    ...e.signals.map((x) => {
      const tags = [x.weakSignal ? t.weakTag : "", x.bridge ? t.bridgeTag : "", x.isolated ? t.isolatedTag : ""]
        .filter(Boolean).join(", ");
      return `  ${x.id.padEnd(4)} ${x.label.padEnd(38)} ${String(x.curiosity).padStart(3)}/100  deg ${x.degree}  ${x.band.padEnd(8)} [${x.theme}]${tags ? "  (" + tags + ")" : ""}`;
    }),
    "",
    t.curiosities,
    ...e.curiosities.map((c) => `  [${c.type}] ${c.detail}`),
    "",
    t.note,
  ];
  return lines.join("\n") + "\n";
}
