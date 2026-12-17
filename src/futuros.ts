// futuros.ts — core of ARA 1393, Explorer of Possible Futures
// (Explorador de Futuros Possíveis).
//
// It explores connections and curiosities among "signals" YOU supply:
// each signal has a strength (0–10, how loud it already is) and a
// novelty (0–10, how surprising it is), plus links to other signals.
// From that it computes a curiosity score, the degree of each node,
// weak signals (quiet but novel), bridges (highly connected nodes),
// theme clusters and a summary. Signals are not predictions and a
// correlation in this network proves neither cause nor future.

export class ErroFuturos extends Error {}

export interface SignalInput {
  id: string;
  label: string;
  theme?: string;
  strength: number;
  novelty: number;
  links?: string[];
}

export type Band = "electric" | "bright" | "faint" | "dim";

export interface SignalResult {
  id: string;
  label: string;
  theme: string;
  strength: number;
  novelty: number;
  /** 0–100: 35% strength + 65% novelty, scaled. Novelty weighs more:
   *  a loud, obvious signal is less curious than a quiet, strange one. */
  curiosity: number;
  band: Band;
  /** Distinct valid neighbours (links out + links in, deduplicated). */
  degree: number;
  neighbors: string[];
  /** Quiet today, surprising: strength <= 4 and novelty >= 7. */
  weakSignal: boolean;
  /** Highly connected hub: degree >= 3. */
  bridge: boolean;
  isolated: boolean;
}

export interface Cluster {
  theme: string;
  count: number;
  averageCuriosity: number;
  weakSignals: number;
  signalIds: string[];
}

export interface Curiosity {
  type: "weak-signal" | "bridge" | "isolated" | "top" | "cross-theme";
  signalId: string;
  detail: string;
}

export interface Exploration {
  signals: SignalResult[];
  clusters: Cluster[];
  curiosities: Curiosity[];
  summary: {
    referenceDate: string;
    signalCount: number;
    connectionCount: number;
    clusterCount: number;
    weakSignalCount: number;
    bridgeCount: number;
    isolatedCount: number;
    averageCuriosity: number;
    topSignalId: string;
    /** Links pointing to ids that do not exist (plus self-links and
     *  duplicates) are ignored, never fatal — and counted here. */
    ignoredLinks: number;
  };
}

const round1 = (v: number) => Math.round(v * 10) / 10;

export function curiosityOf(strength: number, novelty: number): number {
  return Math.round((0.35 * strength + 0.65 * novelty) * 10);
}

export function bandOf(curiosity: number): Band {
  if (curiosity >= 75) return "electric";
  if (curiosity >= 55) return "bright";
  if (curiosity >= 35) return "faint";
  return "dim";
}

function asRecord(v: unknown): Record<string, unknown> {
  if (typeof v !== "object" || v === null || Array.isArray(v))
    throw new ErroFuturos("each signal must be an object");
  return v as Record<string, unknown>;
}

function nota(v: unknown, campo: string, id: string): number {
  if (typeof v !== "number" || !Number.isFinite(v) || v < 0 || v > 10)
    throw new ErroFuturos(`signal "${id}": ${campo} must be a number between 0 and 10`);
  return v;
}

export function explore(input: unknown, referenceDate = "2026-12-17"): Exploration {
  const raw: unknown = Array.isArray(input)
    ? input
    : (input as { signals?: unknown } | null)?.signals;
  if (!Array.isArray(raw) || raw.length === 0)
    throw new ErroFuturos('input must be {"signals":[...]} with at least one signal');

  const seen = new Set<string>();
  const parsed: Required<SignalInput>[] = raw.map((item, i) => {
    const r = asRecord(item);
    const id = typeof r.id === "string" ? r.id.trim() : "";
    if (!id) throw new ErroFuturos(`signal #${i + 1}: id is required (non-empty string)`);
    if (seen.has(id)) throw new ErroFuturos(`duplicate signal id: "${id}"`);
    seen.add(id);
    const label = typeof r.label === "string" ? r.label.trim() : "";
    if (!label) throw new ErroFuturos(`signal "${id}": label is required (non-empty string)`);
    let theme = "general";
    if (r.theme !== undefined) {
      if (typeof r.theme !== "string" || !r.theme.trim())
        throw new ErroFuturos(`signal "${id}": theme must be a non-empty string when present`);
      theme = r.theme.trim();
    }
    let links: string[] = [];
    if (r.links !== undefined) {
      if (!Array.isArray(r.links) || r.links.some((l) => typeof l !== "string"))
        throw new ErroFuturos(`signal "${id}": links must be an array of signal ids (strings)`);
      links = r.links as string[];
    }
    return {
      id, label, theme, links,
      strength: nota(r.strength, "strength", id),
      novelty: nota(r.novelty, "novelty", id),
    };
  });

  // Undirected network: a link counts for both ends. Links to unknown
  // ids, self-links and duplicates are ignored and counted.
  const neighbors = new Map<string, Set<string>>(parsed.map((s) => [s.id, new Set()]));
  const pairs = new Set<string>();
  let ignoredLinks = 0;
  for (const s of parsed) {
    for (const target of s.links) {
      if (target === s.id || !neighbors.has(target)) { ignoredLinks++; continue; }
      const key = [s.id, target].sort().join("\u0000");
      if (pairs.has(key)) { ignoredLinks++; continue; }
      pairs.add(key);
      neighbors.get(s.id)!.add(target);
      neighbors.get(target)!.add(s.id);
    }
  }

  const signals: SignalResult[] = parsed.map((s) => {
    const curiosity = curiosityOf(s.strength, s.novelty);
    const nb = [...neighbors.get(s.id)!].sort();
    return {
      id: s.id, label: s.label, theme: s.theme,
      strength: s.strength, novelty: s.novelty,
      curiosity, band: bandOf(curiosity),
      degree: nb.length, neighbors: nb,
      weakSignal: s.strength <= 4 && s.novelty >= 7,
      bridge: nb.length >= 3,
      isolated: nb.length === 0,
    };
  }).sort((a, b) => b.curiosity - a.curiosity || a.id.localeCompare(b.id));

  const byTheme = new Map<string, SignalResult[]>();
  for (const s of signals) {
    if (!byTheme.has(s.theme)) byTheme.set(s.theme, []);
    byTheme.get(s.theme)!.push(s);
  }
  const clusters: Cluster[] = [...byTheme.entries()].map(([theme, list]) => ({
    theme,
    count: list.length,
    averageCuriosity: round1(list.reduce((a, s) => a + s.curiosity, 0) / list.length),
    weakSignals: list.filter((s) => s.weakSignal).length,
    signalIds: list.map((s) => s.id),
  })).sort((a, b) => b.averageCuriosity - a.averageCuriosity || a.theme.localeCompare(b.theme));

  const byId = new Map(signals.map((s) => [s.id, s]));
  const curiosities: Curiosity[] = [];
  const top = signals[0];
  curiosities.push({ type: "top", signalId: top.id,
    detail: `"${top.label}" is the most curious signal (${top.curiosity}/100).` });
  for (const s of signals.filter((x) => x.weakSignal))
    curiosities.push({ type: "weak-signal", signalId: s.id,
      detail: `"${s.label}" is quiet (strength ${s.strength}) but novel (${s.novelty}) — a classic weak signal.` });
  for (const s of signals.filter((x) => x.bridge))
    curiosities.push({ type: "bridge", signalId: s.id,
      detail: `"${s.label}" bridges ${s.degree} signals across ${new Set(s.neighbors.map((n) => byId.get(n)!.theme)).size} theme(s).` });
  for (const s of signals) {
    const cross = s.neighbors.filter((n) => byId.get(n)!.theme !== s.theme);
    if (cross.length > 0 && s.weakSignal)
      curiosities.push({ type: "cross-theme", signalId: s.id,
        detail: `Weak signal "${s.label}" (${s.theme}) already touches ${cross.length} signal(s) from other themes.` });
  }
  for (const s of signals.filter((x) => x.isolated))
    curiosities.push({ type: "isolated", signalId: s.id,
      detail: `"${s.label}" has no connections yet — isolated signals are easy to miss.` });

  return {
    signals, clusters, curiosities,
    summary: {
      referenceDate,
      signalCount: signals.length,
      connectionCount: pairs.size,
      clusterCount: clusters.length,
      weakSignalCount: signals.filter((s) => s.weakSignal).length,
      bridgeCount: signals.filter((s) => s.bridge).length,
      isolatedCount: signals.filter((s) => s.isolated).length,
      averageCuriosity: round1(signals.reduce((a, s) => a + s.curiosity, 0) / signals.length),
      topSignalId: top.id,
      ignoredLinks,
    },
  };
}
