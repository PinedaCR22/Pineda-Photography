import Fuse from "fuse.js";
import { answers, synonyms, type PixelAnswer } from "../data/pixel";

// =====================================================================
// El "cerebro" de Pixel (no hace falta tocarlo: todo se edita en src/data/pixel.ts)
//
// Cada pregunta pasa por estos pasos antes de buscar la respuesta:
// 1. Se limpia: minúsculas, sin tildes ni signos.
// 2. Se corrigen errores de escritura con Fuse.js ("pajina" → "pagina").
// 3. Cada palabra se lleva a su raíz ("costos" → "cost", "reservar" → "reserv"),
//    para que el plural o la conjugación no importen.
// 4. Los sinónimos se convierten en una misma palabra ("costo", "cuánto sale",
//    "inversión" → "precio"). La lista está en src/data/pixel.ts.
// 5. Se compara con las palabras clave de cada respuesta: las frases completas
//    suman puntos extra y las palabras que aparecen en muchas respuestas valen menos.
// =====================================================================

const STOP = new Set(
  (
    "a al algo algun alguna ante con como cual cuales de del el ella en entre es esta este esto eso ese esa " +
    "ha hay la las le les lo los me mi mis muy no nos o para pero por porque puede pueden puedo q que se ser si " +
    "sin sobre son su sus te tengo tiene tienen tu tus un una uno unos unas usted ustedes y ya yo x k ke " +
    "quiero queria quisiera necesito saber favor porfa pregunta hacer hacen hace tambien mas ok oye " +
    "hay dar estar esta estan tener quien cual donde cuando cuentame dime explicame ocupo gusta gustaria " +
    "ustedes vos usted le podrian podria seria sera tienes haces hago mucho mucha muchos muchas bien puedes pueda " +
    "pasa pasaria cosa cosas cuanto cuanta cuantos cuantas ayudas ayudar ayudame"
  ).split(" "),
);

export const normalize = (text: string) =>
  text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9@.\s]/g, " ")
    .replace(/\.(?=\s|$)/g, " ")
    .replace(/\s+/g, " ")
    .trim();

// ── Raíz de una palabra (versión sencilla para español) ──
const SUFFIXES = [
  "amientos",
  "imientos",
  "amiento",
  "imiento",
  "aciones",
  "uciones",
  "acion",
  "ucion",
  "mente",
  "ables",
  "ibles",
  "able",
  "ible",
  "istas",
  "ista",
  "adores",
  "ador",
  "adas",
  "idas",
  "ados",
  "idos",
  "ada",
  "ida",
  "ado",
  "ido",
  "ando",
  "iendo",
  "aron",
  "ieron",
  "aban",
  "arias",
  "aria",
  "ias",
  "ia",
  "emos",
  "amos",
  "imos",
  "es",
  "as",
  "os",
  "ar",
  "er",
  "ir",
  "an",
  "en",
  "a",
  "e",
  "o",
  "s",
];
export const stem = (w: string) => {
  if (w.length <= 4) return w;
  for (const suf of SUFFIXES) if (w.endsWith(suf) && w.length - suf.length >= 4) return w.slice(0, -suf.length);
  return w;
};

// ── Sinónimos ────────────────────────────────────────────
const synWord = new Map<string, string>(); // palabra o raíz → palabra principal
const synPhrases: [string, string][] = []; // frases de varias palabras → palabra principal
const groupWeight = new Map<string, number>();

for (const g of synonyms) {
  const main = normalize(g.word);
  groupWeight.set(main, g.weight ?? 1);
  for (const v of [g.word, ...g.variants]) {
    const n = normalize(v);
    if (n.includes(" ")) synPhrases.push([n, main]);
    else {
      synWord.set(n, main);
      synWord.set(stem(n), main);
    }
  }
}
synPhrases.sort((a, b) => b[0].length - a[0].length); // primero las frases más largas

// Palabra → su forma "principal" (sinónimo) o su raíz
const canon = (w: string) => (STOP.has(w) ? w : (synWord.get(w) ?? synWord.get(stem(w)) ?? stem(w)));

// ── Vocabulario conocido (para corregir errores de escritura) ──
const vocab = new Set<string>();
for (const a of answers)
  for (const k of [...a.keywords, a.question])
    normalize(k)
      .split(" ")
      .forEach((w) => vocab.add(w));
for (const g of synonyms)
  for (const v of [g.word, ...g.variants])
    normalize(v)
      .split(" ")
      .forEach((w) => vocab.add(w));
STOP.forEach((w) => vocab.delete(w));
const vocabList = [...vocab].filter((w) => w.length > 2);
const vocabStems = new Set(vocabList.map(stem));
const fuse = new Fuse(vocabList, { includeScore: true, threshold: 0.3, ignoreLocation: true, minMatchCharLength: 3 });
const MIN_FIX = 0.82; // parecido mínimo para aceptar una corrección ("pajina" → "pagina" sí, "capital" → "catalogo" no)

// Corrige una palabra mal escrita a la conocida más parecida (y qué tan segura es la corrección)
const correct = (w: string): [string, number] => {
  if (STOP.has(w) || vocab.has(w) || vocabStems.has(stem(w)) || synWord.has(w) || w.length <= 3) return [w, 1];
  let best: [string, number] = [w, 0];
  for (const r of fuse.search(w).slice(0, 5)) {
    if (Math.abs(r.item.length - w.length) > Math.max(2, w.length * 0.35)) continue;
    if (r.item[0] !== w[0] && (r.score ?? 1) > 0.2) continue; // casi nunca se equivoca uno en la primera letra
    const sim = 1 - (r.score ?? 1);
    if (sim > best[1]) best = [r.item, sim];
  }
  return best;
};

// Texto → lista de palabras ya corregidas y llevadas a su forma principal.
// sim = qué tan segura fue la corrección (1 = la palabra estaba bien escrita)
type Token = { w: string; sim: number };
const prepare = (text: string, fix: boolean): Token[] => {
  const raw = normalize(text).split(" ").filter(Boolean);
  const fixed = raw.map((w) => (fix ? correct(w) : ([w, 1] as [string, number])));
  // Si la corrección no es confiable, la palabra se queda como estaba
  const words = fixed.map(([w, sim], i) => (sim >= MIN_FIX ? w : raw[i]));
  const sims = fixed.map(([, sim]) => (sim >= MIN_FIX ? sim : 1));

  // Frases de sinónimos ("cuanto sale" → "precio"), respetando la confianza de cada palabra
  let t = ` ${words.join(" ")} `;
  for (const [phrase, main] of synPhrases) t = t.split(` ${phrase} `).join(` ${main} `);
  const minSim = Math.min(1, ...sims);
  return t
    .trim()
    .split(" ")
    .filter(Boolean)
    .map((w) => {
      const i = words.indexOf(w);
      return { w: canon(w), sim: i >= 0 ? sims[i] : minSim };
    });
};

// ── Índice de las respuestas ─────────────────────────────
// palabra → respuestas que la usan y con qué fuerza:
// 1 si es una palabra clave sola, 0.5 si viene dentro de una frase
const termOwners = new Map<string, Map<string, number>>();
const phrases: { phrase: string; id: string }[] = []; // frases de 2 o más palabras

for (const a of answers) {
  for (const k of [a.question, ...a.keywords]) {
    const toks = prepare(k, false).map((x) => x.w);
    if (toks.length > 1) phrases.push({ phrase: toks.join(" "), id: a.id });
    if (k === a.question) continue; // las palabras sueltas de la pregunta son muy generales
    const strength = toks.filter((w) => !STOP.has(w)).length > 1 ? 0.5 : 1;
    for (const w of toks) {
      if (STOP.has(w) || w.length < 2) continue;
      if (!termOwners.has(w)) termOwners.set(w, new Map());
      const owners = termOwners.get(w)!;
      owners.set(a.id, Math.max(owners.get(a.id) ?? 0, strength));
    }
  }
}

// Cuánto vale una palabra: más si es de un grupo importante (precio, tiempo...), menos si está en muchas respuestas
const weight = (term: string) => {
  const total = [...termOwners.get(term)!.values()].reduce((sum, n) => sum + (n === 1 ? 1 : 0.2), 0);
  return (groupWeight.get(term) ?? 1) / Math.sqrt(Math.max(1, total));
};

export type PixelReply =
  { kind: "answer"; answer: PixelAnswer } | { kind: "options"; options: PixelAnswer[] } | { kind: "unknown" };

const ANSWER_AT = 0.75; // puntaje para contestar directo
const SUGGEST_AT = 0.5; // puntaje para sugerir opciones

export const ask = (question: string): PixelReply => {
  const tokens = prepare(question, true);
  const text = ` ${tokens.map((t) => t.w).join(" ")} `;
  const scores = new Map<string, number>();
  const add = (id: string, n: number) => scores.set(id, (scores.get(id) ?? 0) + n);

  // Frases completas
  const phraseHit = new Map<string, number>();
  for (const { phrase, id } of phrases) {
    if (text.includes(` ${phrase} `)) phraseHit.set(id, Math.min(2, (phraseHit.get(id) ?? 0) + 1.2));
  }
  phraseHit.forEach((n, id) => add(id, n));

  // Palabra por palabra
  const seen = new Set<string>();
  for (const { w, sim } of tokens) {
    if (STOP.has(w) || seen.has(w) || !termOwners.has(w)) continue;
    seen.add(w);
    for (const [id, strength] of termOwners.get(w)!) add(id, sim * weight(w) * strength);
  }

  const ranked = [...scores].sort((a, b) => b[1] - a[1]);
  const byId = (id: string) => answers.find((a) => a.id === id)!;

  if (ranked.length && ranked[0][1] >= ANSWER_AT) return { kind: "answer", answer: byId(ranked[0][0]) };
  const options = ranked.filter(([, s]) => s >= SUGGEST_AT).slice(0, 3);
  if (options.length) return { kind: "options", options: options.map(([id]) => byId(id)) };
  return { kind: "unknown" };
};