import Fuse from "fuse.js";
import { answers, type PixelAnswer } from "../data/pixel";

// =====================================================================
// El "cerebro" de Pixel (no hace falta tocarlo: todo se edita en src/data/pixel.ts)
//
// 1. Limpia el texto: minúsculas, sin tildes ni signos, sin palabras vacías.
// 2. Compara cada palabra con las palabras clave usando Fuse.js, que tolera
//    errores de escritura ("pajina" → "pagina"), y una regla de raíz común
//    para variantes ("cobran" → "cobras", "reservar" → "reservas").
// 3. Las frases completas que coinciden ("cuanto cuesta") suman puntos extra.
// 4. Las palabras que aparecen en muchas respuestas valen menos, para que la
//    palabra más específica decida.
// =====================================================================

const STOP = new Set(
  (
    "a al algo algun alguna ante con como cual cuales de del el ella en entre es esta este esto eso ese esa " +
    "ha hay la las le les lo los me mi mis muy no nos o para pero por porque puede pueden puedo q que se ser si " +
    "sin sobre son su sus te tengo tiene tienen tu tus un una uno unos unas usted ustedes y ya yo x k ke " +
    "quiero queria quisiera necesito saber favor porfa pregunta hacer hacen hace tambien mas ok oye " +
    "hay dar estar esta estan tener quien cual donde cuando cuentame dime explicame ocupo"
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

const words = (text: string) =>
  normalize(text)
    .split(" ")
    .filter((w) => w.length > 1 && !STOP.has(w));

// ── Índice de palabras clave ─────────────────────────────
const termOwners = new Map<string, Set<string>>(); // palabra → respuestas que la usan
const phrases: { phrase: string; id: string }[] = []; // frases de 2 o más palabras

for (const a of answers) {
  // La pregunta cuenta como frase completa; sus palabras sueltas no (son muy generales)
  phrases.push({ phrase: normalize(a.question), id: a.id });
  for (const k of a.keywords) {
    const n = normalize(k);
    if (n.includes(" ")) phrases.push({ phrase: n, id: a.id });
    for (const w of words(k)) {
      if (!termOwners.has(w)) termOwners.set(w, new Set());
      termOwners.get(w)!.add(a.id);
    }
  }
}

const terms = [...termOwners.keys()];
const fuse = new Fuse(terms, { includeScore: true, threshold: 0.3, ignoreLocation: true, minMatchCharLength: 3 });

// Cuánto vale una palabra: menos si aparece en muchas respuestas
const weight = (term: string) => 1 / termOwners.get(term)!.size;

const commonPrefix = (a: string, b: string) => {
  let i = 0;
  while (i < a.length && i < b.length && a[i] === b[i]) i++;
  return i;
};

// Qué tan parecida es una palabra escrita a cada palabra clave (0 a 1)
const similarTerms = (w: string): [string, number][] => {
  if (termOwners.has(w)) return [[w, 1]];
  if (w.length <= 3) return [];
  const found = new Map<string, number>();
  for (const r of fuse.search(w)) {
    // Evita que una palabra corta "quepa" dentro de una larga ("ver" en "servidor")
    if (Math.abs(r.item.length - w.length) > Math.max(2, w.length * 0.35)) continue;
    // Los errores casi nunca están en la primera letra: si cambia, se exige más parecido
    if (r.item[0] !== w[0] && (r.score ?? 1) > 0.2) continue;
    found.set(r.item, 1 - (r.score ?? 1));
  }
  for (const t of terms) {
    const p = commonPrefix(w, t);
    if (p >= 5 && p >= Math.min(w.length, t.length) * 0.8) found.set(t, Math.max(found.get(t) ?? 0, 0.85));
  }
  return [...found];
};

export type PixelReply =
  { kind: "answer"; answer: PixelAnswer } | { kind: "options"; options: PixelAnswer[] } | { kind: "unknown" };

const ANSWER_AT = 0.75; // puntaje para contestar directo
const SUGGEST_AT = 0.5; // puntaje para sugerir opciones

export const ask = (question: string): PixelReply => {
  const text = ` ${normalize(question)} `;
  const scores = new Map<string, number>();
  const add = (id: string, n: number) => scores.set(id, (scores.get(id) ?? 0) + n);

  // Frases completas
  const phraseHit = new Map<string, number>();
  for (const { phrase, id } of phrases) {
    if (text.includes(` ${phrase} `)) phraseHit.set(id, Math.min(2, (phraseHit.get(id) ?? 0) + 1.2));
  }
  phraseHit.forEach((n, id) => add(id, n));

  // Palabra por palabra
  for (const w of new Set(words(question))) {
    const best = new Map<string, number>();
    for (const [term, sim] of similarTerms(w)) {
      const value = sim * weight(term);
      for (const id of termOwners.get(term)!) best.set(id, Math.max(best.get(id) ?? 0, value));
    }
    best.forEach((n, id) => add(id, n));
  }

  const ranked = [...scores].sort((a, b) => b[1] - a[1]);
  const byId = (id: string) => answers.find((a) => a.id === id)!;

  if (ranked.length && ranked[0][1] >= ANSWER_AT) return { kind: "answer", answer: byId(ranked[0][0]) };
  const options = ranked.filter(([, s]) => s >= SUGGEST_AT).slice(0, 3);
  if (options.length) return { kind: "options", options: options.map(([id]) => byId(id)) };
  return { kind: "unknown" };
};