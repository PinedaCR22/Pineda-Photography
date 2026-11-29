import { useState, type ImgHTMLAttributes } from "react";

// Imagen que, si el archivo todavía no existe, muestra un recuadro "Foto pendiente"
// en lugar del ícono de imagen rota. Útil para servicios nuevos sin fotos aún.
const SafeImage = ({ className = "", alt = "", ...props }: ImgHTMLAttributes<HTMLImageElement>) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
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

  return <img {...props} alt={alt} className={className} onError={() => setFailed(true)} />;
};

export default SafeImage;