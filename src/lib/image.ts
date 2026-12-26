// ─────────────────────────────────────────────────────────────
// OPTIMIZACIÓN DE IMÁGENES
// Las fotos de ImgBB se guardan en su tamaño original (muy pesadas).
// Aquí las pedimos a través de wsrv.nl, un servicio gratuito que las
// redimensiona, las comprime en WebP y las guarda en caché en todo el mundo.
// Así cada pantalla descarga solo el tamaño que necesita.
//
// Las fotos locales (/images/...) no se tocan.
// Para desactivarlo, cambia OPTIMIZE a false.
// ─────────────────────────────────────────────────────────────
const OPTIMIZE = true;

const isRemote = (src: string) => /^https?:\/\//.test(src);

/** Dirección de la foto redimensionada a un ancho (en píxeles). */
export const imgUrl = (src: string, width: number, quality = 75) => {
  if (!OPTIMIZE || !isRemote(src)) return src;
  return `https://wsrv.nl/?url=${encodeURIComponent(src)}&w=${width}&q=${quality}&output=webp&we`;
};

/** Varios tamaños de la misma foto, para que el navegador elija el adecuado. */
export const imgSrcSet = (src: string, widths = [480, 800, 1200, 1600, 2000]) =>
  !OPTIMIZE || !isRemote(src) ? undefined : widths.map((w) => `${imgUrl(src, w)} ${w}w`).join(", ");