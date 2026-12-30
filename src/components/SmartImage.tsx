import { useEffect, useRef, useState } from "react";
import type { Photo } from "@/data/properties";
import { photoSrcSet, photoUrl } from "@/lib/format";
import { cn } from "@/utils/cn";

type SmartImageProps = {
  photo: Photo;
  /** Largura do atributo `src` (fallback). */
  width?: number;
  widths?: number[];
  sizes?: string;
  alt?: string;
  className?: string;
  imgClassName?: string;
  /** Use apenas na imagem principal da rota (LCP): carrega sem lazy e com prioridade alta. */
  priority?: boolean;
};

/**
 * Imagem com carregamento progressivo: fundo areia enquanto a foto chega,
 * `srcset` responsivo em WebP, `loading="lazy"` por padrão e fade curto.
 * O contêiner sempre tem proporção definida (aspect-*), então não há
 * deslocamento de layout quando a imagem carrega.
 */
export function SmartImage({
  photo,
  width = 1080,
  widths = [480, 768, 1080, 1400],
  sizes = "100vw",
  alt,
  className,
  imgClassName,
  priority = false,
}: SmartImageProps) {
  const imageRef = useRef<HTMLImageElement>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (imageRef.current?.complete) setLoaded(true);
  }, []);

  return (
    <div className={cn("relative overflow-hidden bg-sand", className)}>
      <img
        ref={imageRef}
        src={photoUrl(photo.id, width)}
        srcSet={photoSrcSet(photo.id, widths)}
        sizes={sizes}
        alt={alt ?? photo.alt}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        decoding="async"
        draggable={false}
        onLoad={() => setLoaded(true)}
        className={cn(
          "h-full w-full object-cover transition-opacity duration-500 ease-out",
          loaded ? "opacity-100" : "opacity-0",
          imgClassName,
        )}
      />
    </div>
  );
}
