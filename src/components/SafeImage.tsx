import { useState, type ImgHTMLAttributes } from "react";
import { imgSrcSet, imgUrl } from "../lib/image";

// Imagen "segura":
// 1. Pide la foto optimizada (tamaño justo para la pantalla, ver src/lib/image.ts).
// 2. Si la versión optimizada falla, intenta con la foto original.
// 3. Si también falla (o la dirección está vacía), muestra el recuadro "Foto pendiente".
//
// "sizes" le dice al navegador qué tan ancha se ve la foto, para elegir el tamaño.
// Por defecto: ancho completo en celular y la mitad de la pantalla en computadora.
type Props = ImgHTMLAttributes<HTMLImageElement> & { src?: string };

const SafeImage = ({
  className = "",
  alt = "",
  src,
  sizes = "(min-width: 1024px) 50vw, 100vw",
  decoding = "async",
  ...props
}: Props) => {
  const [stage, setStage] = useState<"optimized" | "original" | "failed">("optimized");

  if (stage === "failed" || !src) {
    return (
      <div
        role="img"
        aria-label={alt || "Foto pendiente"}
        className={`flex items-center justify-center bg-line text-center text-sm text-muted ${className}`}
      >
        <span className="px-4">
          <span className="block font-display text-2xl text-ink/60 italic">{alt}</span>
          Foto pendiente
        </span>
      </div>
    );
  }

  const optimized = stage === "optimized";
  return (
    <img
      {...props}
      src={optimized ? imgUrl(src, 1200) : src}
      srcSet={optimized ? imgSrcSet(src) : undefined}
      sizes={optimized ? sizes : undefined}
      alt={alt}
      decoding={decoding}
      className={className}
      onError={() => setStage(optimized && imgUrl(src, 1200) !== src ? "original" : "failed")}
    />
  );
};

export default SafeImage;