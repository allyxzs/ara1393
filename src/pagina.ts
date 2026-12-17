// pagina.ts — trilingual weak-signal network page (EN default, PT, ES).
// Every UI string comes from DICIONARIOS; all three languages share the
// exact same key set (enforced by tests/i18n.test.ts). Preference is
// saved in localStorage "ara1393-lang"; English is the default.

export const DICIONARIOS = {
  en: {
    title: "Explorer of Possible Futures",
    subtitle: "A weak-signal network: discover connections and curiosities among signals you supply.",
    badge: "Weak-signal network · local only",
    network: "Signal network",
    networkHint: "Click a node to inspect it; its neighbours light up.",
    signals: "Signals",
    connections: "Connections",
    clusters: "Theme clusters",
    weakSignals: "Weak signals",
    bridges: "Bridges",
    avgCuriosity: "Average curiosity",
    curiosities: "Curiosities found",
    ranked: "Signals ranked by curiosity",
    curiosity: "Curiosity",
    degree: "Degree",
    strength: "Strength",
    novelty: "Novelty",
    theme: "Theme",
    neighbors: "Neighbours",
    weakTag: "weak signal",
    bridgeTag: "bridge",
    isolatedTag: "isolated",
    band_electric: "Electric", band_bright: "Bright", band_faint: "Faint", band_dim: "Dim",
    cur_top: "Most curious", cur_weak: "Weak signal", cur_bridge: "Bridge",
    cur_isolated: "Isolated", cur_cross: "Cross-theme",
    selected: "Selected signal",
    noneSelected: "No signal selected yet — click a node in the network.",
    exploreTitle: "Explore your own signals",
    exploreHint: "Paste JSON like {\"signals\":[{id, label, theme, strength, novelty, links}]}. Nothing leaves this machine.",
    explore: "Explore signals",
    loadDemo: "Reload demo signals",
    error: "Could not explore. Check the JSON and try again.",
    loading: "Loading demo signals…",
    limits: "Honest limits: this explores connections among signals you provide. Scenarios and signals are not predictions; correlation in the network proves neither cause nor future.",
    footer: "ARA 1393 · runs only on 127.0.0.1 · no account, no telemetry, no external network.",
  },
  pt: {
    title: "Explorador de Futuros Possíveis",
    subtitle: "Uma rede de sinais fracos: descubra conexões e curiosidades entre sinais que você fornece.",
    badge: "Rede de sinais fracos · só local",
    network: "Rede de sinais",
    networkHint: "Clique num nó para inspecioná-lo; os vizinhos acendem.",
    signals: "Sinais",
    connections: "Conexões",
    clusters: "Clusters de temas",
    weakSignals: "Sinais fracos",
    bridges: "Pontes",
    avgCuriosity: "Curiosidade média",
    curiosities: "Curiosidades encontradas",
    ranked: "Sinais ordenados por curiosidade",
    curiosity: "Curiosidade",
    degree: "Grau",
    strength: "Força",
    novelty: "Novidade",
    theme: "Tema",
    neighbors: "Vizinhos",
    weakTag: "sinal fraco",
    bridgeTag: "ponte",
    isolatedTag: "isolado",
    band_electric: "Elétrico", band_bright: "Brilhante", band_faint: "Fraco", band_dim: "Apagado",
    cur_top: "Mais curioso", cur_weak: "Sinal fraco", cur_bridge: "Ponte",
    cur_isolated: "Isolado", cur_cross: "Entre temas",
    selected: "Sinal selecionado",
    noneSelected: "Nenhum sinal selecionado — clique num nó da rede.",
    exploreTitle: "Explore seus próprios sinais",
    exploreHint: "Cole um JSON como {\"signals\":[{id, label, theme, strength, novelty, links}]}. Nada sai desta máquina.",
    explore: "Explorar sinais",
    loadDemo: "Recarregar sinais da demo",
    error: "Não foi possível explorar. Confira o JSON e tente de novo.",
    loading: "Carregando sinais da demo…",
    limits: "Limites honestos: isto explora conexões entre sinais que você fornece. Cenários e sinais não são previsões; correlação na rede não prova causa nem futuro.",
    footer: "ARA 1393 · roda só em 127.0.0.1 · sem conta, sem telemetria, sem rede externa.",
  },
  es: {
    title: "Explorador de Futuros Posibles",
    subtitle: "Una red de señales débiles: descubre conexiones y curiosidades entre señales que tú aportas.",
    badge: "Red de señales débiles · solo local",
    network: "Red de señales",
    networkHint: "Haz clic en un nodo para inspeccionarlo; sus vecinos se iluminan.",
    signals: "Señales",
    connections: "Conexiones",
    clusters: "Clústeres de temas",
    weakSignals: "Señales débiles",
    bridges: "Puentes",
    avgCuriosity: "Curiosidad media",
    curiosities: "Curiosidades encontradas",
    ranked: "Señales ordenadas por curiosidad",
    curiosity: "Curiosidad",
    degree: "Grado",
    strength: "Fuerza",
    novelty: "Novedad",
    theme: "Tema",
    neighbors: "Vecinos",
    weakTag: "señal débil",
    bridgeTag: "puente",
    isolatedTag: "aislada",
    band_electric: "Eléctrica", band_bright: "Brillante", band_faint: "Débil", band_dim: "Apagada",
    cur_top: "Más curiosa", cur_weak: "Señal débil", cur_bridge: "Puente",
    cur_isolated: "Aislada", cur_cross: "Entre temas",
    selected: "Señal seleccionada",
    noneSelected: "Ninguna señal seleccionada — haz clic en un nodo de la red.",
    exploreTitle: "Explora tus propias señales",
    exploreHint: "Pega un JSON como {\"signals\":[{id, label, theme, strength, novelty, links}]}. Nada sale de esta máquina.",
    explore: "Explorar señales",
    loadDemo: "Recargar señales de la demo",
    error: "No se pudo explorar. Revisa el JSON e inténtalo de nuevo.",
    loading: "Cargando señales de la demo…",
    limits: "Límites honestos: esto explora conexiones entre señales que tú aportas. Los escenarios y las señales no son predicciones; la correlación en la red no prueba causa ni futuro.",
    footer: "ARA 1393 · funciona solo en 127.0.0.1 · sin cuenta, sin telemetría, sin red externa.",
  },
};

export function paginaHtml(): string {
  const i18n = JSON.stringify(DICIONARIOS);
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>ARA 1393 · Explorer of Possible Futures</title>
<style>
  * { box-sizing: border-box; }
  body { margin:0; font-family: system-ui, -apple-system, "Segoe UI", sans-serif;
    background: radial-gradient(1100px 600px at 85% -10%, #2a3d12 0%, transparent 55%),
                radial-gradient(900px 500px at -10% 110%, #1c2b0e 0%, transparent 55%), #0b1206;
    color:#ecfccb; }
  .wrap { max-width:1180px; margin:0 auto; padding:22px 18px 40px; }
  header { display:flex; flex-wrap:wrap; gap:14px; align-items:flex-start; justify-content:space-between; }
  .badge { display:inline-block; padding:5px 12px; border:1px solid #4d7c0f; border-radius:999px;
    color:#bef264; font-size:12.5px; letter-spacing:.04em; background:rgba(163,230,53,.08); }
  h1 { margin:10px 0 6px; font-size:clamp(28px,4.5vw,44px); line-height:1.08; }
  h1 .neon { color:#a3e635; text-shadow:0 0 22px rgba(163,230,53,.55); }
  .sub { color:#b7c99a; max-width:640px; margin:0; }
  .langs { display:flex; gap:6px; flex-wrap:wrap; }
  .langs button, .pill { padding:7px 16px; border-radius:999px; border:1px solid #3f6212;
    background:rgba(255,255,255,.04); color:#d9f99d; cursor:pointer; font-size:14px; }
  .langs button.on { background:#a3e635; color:#1a2e05; font-weight:700; border-color:#a3e635; }
  .grid { display:grid; grid-template-columns: minmax(0,1.7fr) minmax(0,1fr); gap:16px; margin-top:20px; }
  @media (max-width: 860px) { .grid { grid-template-columns: minmax(0,1fr); } }
  .card { background:rgba(255,255,255,.045); border:1px solid rgba(190,242,100,.18);
    border-radius:20px; padding:18px; backdrop-filter: blur(8px); min-width:0; }
  .card h2 { margin:0 0 6px; font-size:17px; color:#bef264; }
  .hint { color:#93a97c; font-size:13px; margin:0 0 10px; }
  #net { width:100%; height:auto; display:block; }
  #net .edge { stroke:#4d7c0f; stroke-width:1.6; opacity:.55; }
  #net .edge.hot { stroke:#bef264; stroke-width:3; opacity:1; }
  #net .node { cursor:pointer; }
  #net .node circle { fill:#16240a; stroke:#a3e635; stroke-width:2.4; }
  #net .node.weak circle { stroke:#fde68a; stroke-dasharray:5 4; }
  #net .node.sel circle { fill:#a3e635; }
  #net .node text { fill:#ecfccb; font-size:12.5px; text-anchor:middle; pointer-events:none; }
  #net .node.sel text { fill:#1a2e05; font-weight:700; }
  .stats { display:grid; grid-template-columns:repeat(auto-fit,minmax(120px,1fr)); gap:12px; }
  .stat { background:rgba(163,230,53,.07); border:1px solid rgba(190,242,100,.16);
    border-radius:16px; padding:14px; min-width:0; }
  .stat b { display:block; font-size:34px; line-height:1; color:#bef264; }
  .stat span { color:#b7c99a; font-size:12.5px; overflow-wrap:anywhere; }
  ul.cur { list-style:none; margin:0; padding:0; display:grid; gap:9px; }
  ul.cur li { background:rgba(255,255,255,.04); border-left:3px solid #a3e635;
    border-radius:10px; padding:9px 12px; font-size:14px; color:#e7f5c8; overflow-wrap:anywhere; }
  ul.cur .tag { color:#bef264; font-weight:700; font-size:12px; text-transform:uppercase; letter-spacing:.05em; }
  .rows { display:grid; gap:8px; }
  .row { display:flex; flex-wrap:wrap; gap:8px 14px; align-items:center;
    background:rgba(255,255,255,.035); border-radius:12px; padding:10px 12px; font-size:14px; }
  .row .id { font-weight:800; color:#bef264; }
  .row .label { flex:1 1 200px; min-width:0; overflow-wrap:anywhere; }
  .row .bar { flex:0 1 150px; height:9px; border-radius:99px; background:#22331a; overflow:hidden; }
  .row .bar i { display:block; height:100%; background:linear-gradient(90deg,#65a30d,#bef264); }
  .chip { padding:2px 10px; border-radius:999px; border:1px solid #4d7c0f; font-size:12px; color:#d9f99d; }
  .chip.amber { border-color:#b45309; color:#fde68a; }
  .clusters { display:flex; flex-wrap:wrap; gap:9px; }
  textarea { width:100%; min-height:130px; border-radius:14px; border:1px solid #3f6212;
    background:rgba(0,0,0,.35); color:#ecfccb; padding:12px; font-family:ui-monospace,monospace; font-size:13px; }
  .actions { display:flex; flex-wrap:wrap; gap:9px; margin-top:12px; }
  .primary { background:#a3e635; color:#1a2e05; font-weight:700; border-color:#a3e635; }
  .err { color:#fca5a5; min-height:20px; font-size:14px; }
  .limits { margin-top:16px; border:1px dashed #4d7c0f; border-radius:16px; padding:14px 16px; color:#d9f99d; font-size:14px; }
  footer { color:#7d9b6a; font-size:13px; margin-top:18px; }
  .detail b { color:#bef264; }
</style>
</head>
<body>
<div class="wrap">
  <header>
    <div>
      <span class="badge" data-i18n="badge"></span>
      <h1>ARA 1393 · <span class="neon" data-i18n="title"></span></h1>
      <p class="sub" data-i18n="subtitle"></p>
    </div>
    <nav class="langs" aria-label="Language">
      <button type="button" data-lang="en">EN</button>
      <button type="button" data-lang="pt">PT</button>
      <button type="button" data-lang="es">ES</button>
    </nav>
  </header>

  <div class="grid">
    <section class="card">
      <h2 data-i18n="network"></h2>
      <p class="hint" data-i18n="networkHint"></p>
      <svg id="net" viewBox="0 0 640 460" role="img" aria-label="signal network"></svg>
      <div class="detail" id="detail"></div>
    </section>
    <section class="card">
      <div class="stats" id="stats"></div>
      <h2 style="margin-top:18px" data-i18n="curiosities"></h2>
      <ul class="cur" id="curiosities"></ul>
    </section>
  </div>

  <section class="card" style="margin-top:16px">
    <h2 data-i18n="ranked"></h2>
    <div class="rows" id="ranked"></div>
    <h2 style="margin-top:18px" data-i18n="clusters"></h2>
    <div class="clusters" id="clusters"></div>
  </section>

  <section class="card" style="margin-top:16px">
    <h2 data-i18n="exploreTitle"></h2>
    <p class="hint" data-i18n="exploreHint"></p>
    <textarea id="input" spellcheck="false"></textarea>
    <div class="actions">
      <button type="button" class="pill primary" id="exploreBtn" data-i18n="explore"></button>
      <button type="button" class="pill" id="demoBtn" data-i18n="loadDemo"></button>
    </div>
    <p class="err" id="err"></p>
  </section>

  <p class="limits" data-i18n="limits"></p>
  <footer data-i18n="footer"></footer>
</div>
<script id="i18n-data" type="application/json">${i18n}</script>
<script>
var I18N = JSON.parse(document.getElementById("i18n-data").textContent);
var lang = localStorage.getItem("ara1393-lang") || "en";
if (!I18N[lang]) lang = "en";
var data = null, selected = null;
function t(k){ return I18N[lang][k] || k; }
function esc(s){ return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;"); }
var SAMPLE = JSON.stringify({signals:[
  {id:"A",label:"Community repair hubs",theme:"community",strength:3,novelty:8,links:["B","C"]},
  {id:"B",label:"Shared tool libraries",theme:"community",strength:4,novelty:7,links:["A"]},
  {id:"C",label:"Night transit pilots",theme:"cities",strength:5,novelty:6,links:["A"]}
]}, null, 2);

function render(){
  document.documentElement.lang = lang === "pt" ? "pt-BR" : lang;
  document.title = "ARA 1393 · " + t("title");
  document.querySelectorAll("[data-i18n]").forEach(function(el){ el.textContent = t(el.getAttribute("data-i18n")); });
  document.querySelectorAll("[data-lang]").forEach(function(b){ b.classList.toggle("on", b.getAttribute("data-lang") === lang); });
  if (!data) { document.getElementById("detail").textContent = t("loading"); return; }
  var s = data.summary;
  var stats = [[s.signalCount,"signals"],[s.connectionCount,"connections"],[s.clusterCount,"clusters"],
    [s.weakSignalCount,"weakSignals"],[s.bridgeCount,"bridges"],[s.averageCuriosity,"avgCuriosity"]];
  document.getElementById("stats").innerHTML = stats.map(function(x){
    return '<div class="stat"><b>' + x[0] + '</b><span>' + esc(t(x[1])) + '</span></div>';
  }).join("");
  // network: deterministic circular layout, radius by curiosity
  var W = 640, H = 460, cx = W/2, cy = H/2, R = 168;
  var pos = {};
  data.signals.forEach(function(sig, i){
    var a = (i / data.signals.length) * Math.PI * 2 - Math.PI/2;
    pos[sig.id] = { x: cx + Math.cos(a)*R, y: cy + Math.sin(a)*R*0.82 };
  });
  var seen = {}, edges = "";
  data.signals.forEach(function(sig){
    sig.neighbors.forEach(function(n){
      var key = [sig.id, n].sort().join("|");
      if (seen[key]) return; seen[key] = 1;
      var hot = selected && (sig.id === selected || n === selected);
      edges += '<line class="edge' + (hot ? " hot" : "") + '" x1="' + pos[sig.id].x.toFixed(1) +
        '" y1="' + pos[sig.id].y.toFixed(1) + '" x2="' + pos[n].x.toFixed(1) + '" y2="' + pos[n].y.toFixed(1) + '"/>';
    });
  });
  var nodes = data.signals.map(function(sig){
    var r = 17 + sig.curiosity / 6;
    return '<g class="node' + (sig.weakSignal ? " weak" : "") + (selected === sig.id ? " sel" : "") +
      '" data-node="' + esc(sig.id) + '"><circle cx="' + pos[sig.id].x.toFixed(1) + '" cy="' + pos[sig.id].y.toFixed(1) +
      '" r="' + r.toFixed(1) + '"/><text x="' + pos[sig.id].x.toFixed(1) + '" y="' + (pos[sig.id].y + 4).toFixed(1) + '">' +
      esc(sig.id) + '</text></g>';
  }).join("");
  document.getElementById("net").innerHTML = edges + nodes;
  document.querySelectorAll("[data-node]").forEach(function(g){
    g.addEventListener("click", function(){ selected = g.getAttribute("data-node"); render(); });
  });
  var sel = data.signals.filter(function(x){ return x.id === selected; })[0];
  document.getElementById("detail").innerHTML = sel
    ? "<b>" + esc(t("selected")) + ":</b> " + esc(sel.id) + " · " + esc(sel.label) + " — " +
      esc(t("curiosity")) + " " + sel.curiosity + "/100 · " + esc(t("degree")) + " " + sel.degree +
      " · " + esc(t("strength")) + " " + sel.strength + " · " + esc(t("novelty")) + " " + sel.novelty +
      " · " + esc(t("theme")) + ": " + esc(sel.theme) +
      (sel.neighbors.length ? " · " + esc(t("neighbors")) + ": " + sel.neighbors.map(esc).join(", ") : "")
    : esc(t("noneSelected"));
  var curKey = { "top":"cur_top", "weak-signal":"cur_weak", "bridge":"cur_bridge", "isolated":"cur_isolated", "cross-theme":"cur_cross" };
  document.getElementById("curiosities").innerHTML = data.curiosities.map(function(c){
    return '<li><span class="tag">' + esc(t(curKey[c.type] || c.type)) + '</span> ' + esc(c.detail) + '</li>';
  }).join("");
  document.getElementById("ranked").innerHTML = data.signals.map(function(sig){
    var chips = '<span class="chip">' + esc(t("band_" + sig.band)) + '</span>' +
      (sig.weakSignal ? '<span class="chip amber">' + esc(t("weakTag")) + '</span>' : "") +
      (sig.bridge ? '<span class="chip">' + esc(t("bridgeTag")) + '</span>' : "") +
      (sig.isolated ? '<span class="chip amber">' + esc(t("isolatedTag")) + '</span>' : "");
    return '<div class="row"><span class="id">' + esc(sig.id) + '</span><span class="label">' + esc(sig.label) +
      ' <span class="chip">' + esc(sig.theme) + '</span></span><span class="bar"><i style="width:' + sig.curiosity +
      '%"></i></span><b>' + sig.curiosity + '</b><span>' + esc(t("degree")) + ' ' + sig.degree + '</span>' + chips + '</div>';
  }).join("");
  document.getElementById("clusters").innerHTML = data.clusters.map(function(c){
    return '<span class="chip">' + esc(c.theme) + ' · ' + c.count + ' · ' + esc(t("avgCuriosity")) + ' ' + c.averageCuriosity + '</span>';
  }).join("");
}
function loadDemo(){
  fetch("/api/demo").then(function(r){ return r.json(); }).then(function(d){
    data = d; selected = d.summary.topSignalId;
    document.getElementById("err").textContent = ""; render();
  }).catch(function(){ document.getElementById("err").textContent = t("error"); });
}
document.querySelectorAll("[data-lang]").forEach(function(b){
  b.addEventListener("click", function(){ lang = b.getAttribute("data-lang"); localStorage.setItem("ara1393-lang", lang); render(); });
});
document.getElementById("demoBtn").addEventListener("click", loadDemo);
document.getElementById("exploreBtn").addEventListener("click", function(){
  var payload;
  try { payload = JSON.parse(document.getElementById("input").value); }
  catch(e){ document.getElementById("err").textContent = t("error"); return; }
  fetch("/api/explore", { method:"POST", headers:{"content-type":"application/json"}, body: JSON.stringify(payload) })
    .then(function(r){ return r.json().then(function(d){ return { ok:r.ok, d:d }; }); })
    .then(function(x){
      if (!x.ok) { document.getElementById("err").textContent = t("error") + " " + (x.d.error || ""); return; }
      data = x.d; selected = x.d.summary.topSignalId;
      document.getElementById("err").textContent = ""; render();
    }).catch(function(){ document.getElementById("err").textContent = t("error"); });
});
document.getElementById("input").value = SAMPLE;
render(); loadDemo();
</script>
</body>
</html>
`;
}
