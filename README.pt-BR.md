# ARA 1393 · Explorador de Futuros Possíveis

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![Demo do ARA 1393](assets/demo.gif)

<img src="assets/logo.svg" alt="Logo do ARA 1393" width="120">

> **Sinais quietos, curiosidades barulhentas.** Uma rede local de sinais
> fracos que descobre conexões e curiosidades entre futuros que você
> observa — em inglês, português e espanhol.

O ARA 1393 (Explorer of Possible Futures) recebe **sinais que você
fornece** — cada um com força (0–10, o quanto já é barulhento), novidade
(0–10, o quanto é surpreendente), um tema e links para outros sinais — e
mapeia a rede: uma **pontuação de curiosidade** por sinal (35% força +
65% novidade, então quieto-e-estranho vence barulhento-e-óbvio), o
**grau** (conexões válidas), a **banda** (elétrico / brilhante / fraco /
apagado), **sinais fracos** (força ≤ 4 e novidade ≥ 7), **pontes**
(grau ≥ 3), **clusters de temas** e uma lista de **curiosidades**
encontradas na rede. Tudo roda na sua máquina: sem conta, sem
telemetria, sem rede externa, zero dependências.

![Painel do ARA 1393](assets/print.png)

## Demo (saída real, sinais fictícios)

```console
$ ./bin/ara1393 demo --lang pt
ARA 1393 Explorador de Futuros Possíveis — demo (sinais fictícios) (2026-12-17)
Sinais: 10 · Conexões: 11 · Clusters de temas: 5
Sinais fracos: 6 · Pontes: 3 · Curiosidade média: 61.6/100

Sinais ordenados por curiosidade (curiosidade / grau / banda):
  S4   Night markets as transit hubs           69/100  deg 2  bright   [cities]  (sinal fraco)
  S10  Intergenerational skill swaps           66/100  deg 2  bright   [community]  (sinal fraco)
  S2   Neighborhood battery sharing            66/100  deg 3  bright   [energy]  (sinal fraco, ponte)
  S5   Vertical farms in parking garages       63/100  deg 2  bright   [food]
  S8   Repair cafés as job training            63/100  deg 3  bright   [work]  (sinal fraco, ponte)
  S3   15-minute micro-cities                  60/100  deg 3  bright   [cities]  (ponte)
  ...
```

A demo é determinística e offline: 10 sinais fictícios, data de
referência 2026-12-17. Experimente `./bin/ara1393 demo --lang en` ou
`--lang es`.

![Curiosidade por sinal](assets/grafico.svg)

## Como rodar

Requer Node.js 22+ (type stripping nativo de TypeScript). Sem etapa de
instalação.

```bash
./bin/ara1393 demo                          # demo offline (sinais fictícios)
./bin/ara1393 demo --lang pt                # relatório em português (en|pt|es)
./bin/ara1393 demo --json                   # a mesma demo em JSON
./bin/ara1393 explore exemplo/sinais.json   # explore seus próprios sinais
./bin/ara1393 grafico                       # imprime o gráfico SVG (ou: grafico out.svg)
./bin/ara1393 serve                         # página web em http://127.0.0.1:13930/
./bin/ara1393 --version
```

A página web é totalmente trilíngue: **inglês por padrão**, com seletor
visível EN/PT/ES cuja escolha é salva em `localStorage`
(`ara1393-lang`). O herói é um grafo clicável da rede de sinais — clique
num nó e os vizinhos acendem — além de cartões de resumo com números
grandes, a lista de curiosidades, os sinais ordenados e um formulário
para explorar seu próprio JSON.

### Formato de entrada

```json
{"signals":[
  {"id":"A","label":"Community repair hubs","theme":"community",
   "strength":3,"novelty":8,"links":["B","C"]},
  {"id":"B","label":"Shared tool libraries","theme":"community",
   "strength":4,"novelty":7,"links":["A"]}
]}
```

`id` e `label` são obrigatórios e os ids devem ser únicos; `strength` e
`novelty` devem ser números de 0 a 10; `theme` é opcional (padrão
`"general"`); `links` é opcional. **Links para ids que não existem são
ignorados e contados** (`summary.ignoredLinks`), nunca fatais — o mesmo
vale para auto-links e duplicados. Entrada inválida falha com mensagem
de erro clara.

## API (só local, 127.0.0.1:13930)

| Rota | O que retorna |
|---|---|
| `GET /` | Página trilíngue da rede (EN/PT/ES) |
| `GET /api/health` | `{"ok":true,"agente":"ara1393","porta":13930}` |
| `GET /api/demo` | A exploração da demo fictícia em JSON |
| `POST /api/explore` | Corpo `{"signals":[...]}` → exploração completa em JSON (400 em entrada inválida) |

## Testes

```bash
make test    # node --test tests/*.test.ts
make check   # testes + diff do grafico.svg determinístico + demo + exemplo
```

Os testes cobrem a matemática do núcleo (curiosidade, grau, sinais
fracos, pontes, clusters, links ignorados), erros de validação, o
gráfico determinístico, os três dicionários i18n (conjuntos de chaves
idênticos), os três READMEs e o servidor HTTP (health, demo, POST
explore).

## Privacidade

Local e privado por desenho: o servidor escuta só em `127.0.0.1:13930`,
não há requisições externas, CDN, telemetria nem dependências. Seus
sinais nunca saem da sua máquina.

## Limites honestos

Isto explora conexões entre sinais **que você fornece**. Cenários e
sinais **não são previsões**; correlação na rede não prova causa nem
futuro. A pontuação de curiosidade é uma heurística simples e
transparente (35% força + 65% novidade) feita para despertar perguntas,
não para ranquear o que realmente vai acontecer. Os sinais da demo são
fictícios.

## Licença

MIT — Copyright (c) 2026 allyxzs. Veja [LICENSE](LICENSE).
