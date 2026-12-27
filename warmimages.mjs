// "Calienta" la caché de wsrv.nl: pide una vez cada foto en todos los tamaños
// que usa la página, para que el primer visitante no tenga que esperar.
// Uso (desde la carpeta del proyecto):  node warm-images.mjs
// Córrelo cada vez que agregues o cambies fotos en services.ts o en la portada.
import { readFileSync } from "node:fs";

const files = ["src/data/services.ts", "src/data/productions.ts", "src/components/VideoSection.tsx"];
const urls = [
  ...new Set(files.flatMap((f) => readFileSync(f, "utf8").match(/https:\/\/i\.ibb\.co\/[^"\s]+/g) ?? [])),
];
const widths = [480, 600, 800, 1200, 1600, 2000]; // los mismos de src/lib/image.ts y la portada

const wsrv = (src, w) => `https://wsrv.nl/?url=${encodeURIComponent(src)}&w=${w}&q=75&output=webp&we`;
const jobs = urls.flatMap((u) => widths.map((w) => wsrv(u, w)));

console.log(`Preparando ${urls.length} fotos × ${widths.length} tamaños = ${jobs.length} versiones...`);
let done = 0;
let failed = 0;

// De 6 en 6, para no saturar el servicio
for (let i = 0; i < jobs.length; i += 6) {
  await Promise.all(
    jobs.slice(i, i + 6).map(async (url) => {
      try {
        const res = await fetch(url);
        await res.arrayBuffer();
        if (!res.ok) failed++;
      } catch {
        failed++;
      }
      done++;
    }),
  );
  process.stdout.write(`\r${done}/${jobs.length}`);
}
console.log(failed ? `\nListo, con ${failed} errores.` : "\n✅ Listo: todas las fotos quedaron en caché.");