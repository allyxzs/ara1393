# ARA 1393 · Explorador de Futuros Posibles

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![Demo de ARA 1393](assets/demo.gif)

<img src="assets/logo.svg" alt="Logo de ARA 1393" width="120">

> **Señales silenciosas, curiosidades ruidosas.** Una red local de
> señales débiles que descubre conexiones y curiosidades entre futuros
> que observas — en inglés, portugués y español.

ARA 1393 (Explorer of Possible Futures) recibe **señales que tú
aportas** — cada una con fuerza (0–10, cuánto ruido ya hace), novedad
(0–10, cuánto sorprende), un tema y enlaces a otras señales — y mapea
la red: una **puntuación de curiosidad** por señal (35% fuerza + 65%
novedad, así que silenciosa-y-extraña vence a ruidosa-y-obvia), el
**grado** (conexiones válidas), la **banda** (eléctrica / brillante /
débil / apagada), **señales débiles** (fuerza ≤ 4 y novedad ≥ 7),
**puentes** (grado ≥ 3), **clústeres de temas** y una lista de
**curiosidades** encontradas en la red. Todo funciona en tu máquina:
sin cuenta, sin telemetría, sin red externa, cero dependencias.

![Panel de ARA 1393](assets/print.png)

## Demo (salida real, señales ficticias)

```console
$ ./bin/ara1393 demo --lang es
ARA 1393 Explorador de Futuros Posibles — demo (señales ficticias) (2026-12-17)
Señales: 10 · Conexiones: 11 · Clústeres de temas: 5
Señales débiles: 6 · Puentes: 3 · Curiosidad media: 61.6/100

Señales ordenadas por curiosidad (curiosidad / grado / banda):
  S4   Night markets as transit hubs           69/100  deg 2  bright   [cities]  (señal débil)
  S10  Intergenerational skill swaps           66/100  deg 2  bright   [community]  (señal débil)
  S2   Neighborhood battery sharing            66/100  deg 3  bright   [energy]  (señal débil, puente)
  S5   Vertical farms in parking garages       63/100  deg 2  bright   [food]
  S8   Repair cafés as job training            63/100  deg 3  bright   [work]  (señal débil, puente)
  S3   15-minute micro-cities                  60/100  deg 3  bright   [cities]  (puente)
  ...
```

La demo es determinista y sin conexión: 10 señales ficticias, fecha de
referencia 2026-12-17. Prueba `./bin/ara1393 demo --lang en` o
`--lang pt`.

![Curiosidad por señal](assets/grafico.svg)

## Cómo ejecutar

Requiere Node.js 22+ (type stripping nativo de TypeScript). Sin paso de
instalación.

```bash
./bin/ara1393 demo                          # demo sin conexión (señales ficticias)
./bin/ara1393 demo --lang es                # informe en español (en|pt|es)
./bin/ara1393 demo --json                   # la misma demo en JSON
./bin/ara1393 explore exemplo/sinais.json   # explora tus propias señales
./bin/ara1393 grafico                       # imprime el gráfico SVG (o: grafico out.svg)
./bin/ara1393 serve                         # página web en http://127.0.0.1:13930/
./bin/ara1393 --version
```

La página web es totalmente trilingüe: **inglés por defecto**, con un
selector visible EN/PT/ES cuya elección se guarda en `localStorage`
(`ara1393-lang`). El héroe es un grafo clicable de la red de señales —
haz clic en un nodo y sus vecinos se iluminan — además de tarjetas de
resumen con números grandes, la lista de curiosidades, las señales
ordenadas y un formulario para explorar tu propio JSON.

### Formato de entrada

```json
{"signals":[
  {"id":"A","label":"Community repair hubs","theme":"community",
   "strength":3,"novelty":8,"links":["B","C"]},
  {"id":"B","label":"Shared tool libraries","theme":"community",
   "strength":4,"novelty":7,"links":["A"]}
]}
```

`id` y `label` son obligatorios y los ids deben ser únicos; `strength`
y `novelty` deben ser números de 0 a 10; `theme` es opcional (por
defecto `"general"`); `links` es opcional. **Los enlaces a ids que no
existen se ignoran y se cuentan** (`summary.ignoredLinks`), nunca son
fatales — lo mismo vale para autoenlaces y duplicados. Una entrada
inválida falla con un mensaje de error claro.

## API (solo local, 127.0.0.1:13930)

| Ruta | Qué devuelve |
|---|---|
| `GET /` | Página trilingüe de la red (EN/PT/ES) |
| `GET /api/health` | `{"ok":true,"agente":"ara1393","porta":13930}` |
| `GET /api/demo` | La exploración de la demo ficticia en JSON |
| `POST /api/explore` | Cuerpo `{"signals":[...]}` → exploración completa en JSON (400 con entrada inválida) |

## Pruebas

```bash
make test    # node --test tests/*.test.ts
make check   # pruebas + diff del grafico.svg determinista + demo + ejemplo
```

Las pruebas cubren la matemática del núcleo (curiosidad, grado, señales
débiles, puentes, clústeres, enlaces ignorados), errores de validación,
el gráfico determinista, los tres diccionarios i18n (conjuntos de claves
idénticos), los tres README y el servidor HTTP (health, demo, POST
explore).

## Privacidad

Local y privado por diseño: el servidor escucha solo en
`127.0.0.1:13930`, no hay peticiones externas, CDN, telemetría ni
dependencias. Tus señales nunca salen de tu máquina.

## Límites honestos

Esto explora conexiones entre señales **que tú aportas**. Los escenarios
y las señales **no son predicciones**; la correlación en la red no
prueba causa ni futuro. La puntuación de curiosidad es una heurística
simple y transparente (35% fuerza + 65% novedad) pensada para despertar
preguntas, no para clasificar lo que realmente ocurrirá. Las señales de
la demo son ficticias.

## Licencia

MIT — Copyright (c) 2026 allyxzs. Véase [LICENSE](LICENSE).
