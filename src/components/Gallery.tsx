import { useCallback, useEffect, useMemo, useRef, useState, type TouchEvent } from "react";
import type { Photo } from "@/data/properties";
import { Icon } from "@/components/Icons";
import { SmartImage } from "@/components/SmartImage";
import { photoSrcSet, photoUrl } from "@/lib/format";
import { groupPhotosByRoom } from "@/lib/properties";
import { useModal } from "@/lib/useModal";
import { cn } from "@/utils/cn";

const stageControl =
  "inline-flex h-11 w-11 items-center justify-center rounded-[2px] border border-ink/10 bg-paper/95 text-ink transition-colors duration-200 hover:bg-paper";
const viewerControl =
  "inline-flex h-11 w-11 items-center justify-center rounded-[2px] border border-paper/25 bg-ink/50 text-paper transition-colors duration-200 hover:border-paper hover:bg-paper hover:text-ink";

type PropertyGalleryProps = {
  photos: Photo[];
  title: string;
};

/**
 * Galeria do imóvel — o centro da exploração da casa.
 * Foto principal + miniaturas + navegação por ambientes ("Fachada", "Sala",
 * "Cozinha"…) e visualizador em tela cheia com swipe, setas do teclado,
 * miniaturas e foco preso.
 */
export function PropertyGallery({ photos, title }: PropertyGalleryProps) {
  const [index, setIndex] = useState(0);
  const [viewerOpen, setViewerOpen] = useState(false);

  const rooms = useMemo(() => groupPhotosByRoom(photos), [photos]);
  const photo = photos[index];
  const total = photos.length;

  // Atualização funcional: teclas repetidas ou cliques rápidos nunca "perdem" passo.
  const step = useCallback(
    (delta: number) => setIndex((current) => (current + delta + total) % total),
    [total],
  );

  return (
    <div>
      <div className="relative bg-sand">
        <button
          type="button"
          onClick={() => setViewerOpen(true)}
          aria-label={`Abrir foto em tela cheia: ${photo.alt}`}
          className="block w-full cursor-zoom-in"
        >
          <SmartImage
            key={photo.id}
            photo={photo}
            className="aspect-[4/3] md:aspect-[16/9]"
            width={1600}
            widths={[640, 900, 1280, 1600]}
            sizes="(min-width: 1400px) 1264px, 100vw"
            priority={index === 0}
            imgClassName="animate-fade"
          />
        </button>

        <button
          type="button"
          onClick={() => setViewerOpen(true)}
          className="absolute right-3 top-3 inline-flex h-10 items-center gap-2 rounded-[2px] bg-paper/95 px-3 text-[12.5px] font-medium text-ink transition-colors duration-200 hover:bg-paper"
        >
          <Icon.Expand className="h-4 w-4" />
          Tela cheia
        </button>

        {total > 1 && (
          <div className="absolute bottom-3 right-3 flex gap-2">
            <button
              type="button"
              onClick={() => step(-1)}
              aria-label="Foto anterior"
              className={stageControl}
            >
              <Icon.ChevronLeft />
            </button>
            <button
              type="button"
              onClick={() => step(1)}
              aria-label="Próxima foto"
              className={stageControl}
            >
              <Icon.ChevronRight />
            </button>
          </div>
        )}
      </div>

      <div className="mt-3 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <p className="max-w-[78ch] text-[12.5px] leading-relaxed text-muted">
          <span className="font-medium text-ink">{photo.room}</span> — {photo.alt}
        </p>
        <p className="shrink-0 text-[12px] tabular-nums text-muted" aria-live="polite">
          {index + 1} de {total}
        </p>
      </div>

      {total > 1 && (
        <ul
          aria-label="Todas as fotos do imóvel"
          className="no-scrollbar mt-4 flex gap-2 overflow-x-auto pb-1"
        >
          {photos.map((item, position) => (
            <li key={`${item.id}-${position}`} className="shrink-0">
              <button
                type="button"
                onClick={() => setIndex(position)}
                aria-label={`Ver foto ${position + 1}: ${item.room} — ${item.alt}`}
                aria-current={position === index ? "true" : undefined}
                className={cn(
                  "block w-[92px] overflow-hidden rounded-[2px] border transition-[border-color,opacity] duration-200 sm:w-[122px]",
                  position === index
                    ? "border-ink opacity-100"
                    : "border-transparent opacity-60 hover:opacity-100",
                )}
              >
                <SmartImage
                  photo={item}
                  className="aspect-[4/3]"
                  width={320}
                  widths={[200, 320, 480]}
                  sizes="122px"
                />
              </button>
            </li>
          ))}
        </ul>
      )}

      {rooms.length > 1 && (
        <div className="mt-5 border-t border-line pt-4">
          <p className="text-[12px] text-muted">Ambientes</p>
          <ul className="mt-2.5 flex flex-wrap gap-x-5 gap-y-2">
            {rooms.map((room) => {
              const active = room.indexes.includes(index);
              return (
                <li key={room.room}>
                  <button
                    type="button"
                    onClick={() => setIndex(room.indexes[0])}
                    aria-pressed={active}
                    className={cn(
                      "text-[13.5px] transition-colors duration-200",
                      active
                        ? "text-ink underline decoration-ink underline-offset-4"
                        : "text-muted hover:text-ink",
                    )}
                  >
                    {room.room}
                    {room.indexes.length > 1 && (
                      <span className="ml-1 text-[12px] text-muted">({room.indexes.length})</span>
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      )}

      {viewerOpen && (
        <PhotoViewer
          photos={photos}
          index={index}
          title={title}
          onSelect={setIndex}
          onStep={step}
          onClose={() => setViewerOpen(false)}
        />
      )}
    </div>
  );
}

function PhotoViewer({
  photos,
  index,
  title,
  onSelect,
  onStep,
  onClose,
}: {
  photos: Photo[];
  index: number;
  title: string;
  onSelect: (index: number) => void;
  onStep: (delta: number) => void;
  onClose: () => void;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const touchStartX = useRef<number | null>(null);

  useModal({ onClose, containerRef, initialFocusRef: closeRef });

  const total = photos.length;
  const photo = photos[index];

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "ArrowRight") onStep(1);
      else if (event.key === "ArrowLeft") onStep(-1);
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [onStep]);

  function handleTouchStart(event: TouchEvent<HTMLDivElement>) {
    touchStartX.current = event.touches[0].clientX;
  }

  function handleTouchEnd(event: TouchEvent<HTMLDivElement>) {
    const start = touchStartX.current;
    touchStartX.current = null;
    if (start === null) return;
    const delta = event.changedTouches[0].clientX - start;
    if (Math.abs(delta) > 48) onStep(delta < 0 ? 1 : -1);
  }

  return (
    <div
      ref={containerRef}
      role="dialog"
      aria-modal="true"
      aria-label={`Fotos do imóvel: ${title}`}
      className="animate-fade fixed inset-0 z-[80] flex flex-col bg-ink text-paper"
    >
      <div className="flex h-14 shrink-0 items-center justify-between gap-4 px-4 sm:px-6">
        <p className="text-[12.5px] tabular-nums text-paper/70" aria-live="polite">
          {index + 1} de {total} · {photo.room}
        </p>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Fechar fotos"
          className={viewerControl}
        >
          <Icon.Close />
        </button>
      </div>

      <div
        className="relative flex min-h-0 flex-1 items-center justify-center overflow-hidden px-2 sm:px-6"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <img
          key={photo.id}
          src={photoUrl(photo.id, 1400)}
          srcSet={photoSrcSet(photo.id, [900, 1400, 1800])}
          sizes="(min-width: 1500px) 1400px, 100vw"
          alt={photo.alt}
          loading="eager"
          decoding="async"
          draggable={false}
          className="animate-fade max-h-full w-auto max-w-full object-contain"
        />

        {total > 1 && (
          <>
            <button
              type="button"
              onClick={() => onStep(-1)}
              aria-label="Foto anterior"
              className={cn(viewerControl, "absolute left-2 top-1/2 z-10 -translate-y-1/2 sm:left-5")}
            >
              <Icon.ChevronLeft />
            </button>
            <button
              type="button"
              onClick={() => onStep(1)}
              aria-label="Próxima foto"
              className={cn(viewerControl, "absolute right-2 top-1/2 z-10 -translate-y-1/2 sm:right-5")}
            >
              <Icon.ChevronRight />
            </button>
          </>
        )}
      </div>

      <div className="shrink-0 px-4 pb-[max(1rem,env(safe-area-inset-bottom))] pt-3 sm:px-6">
        <p className="mx-auto max-w-[82ch] text-center text-[12px] leading-relaxed text-paper/60 sm:text-[12.5px]">
          {photo.alt} · imagem ilustrativa
        </p>
        <ul
          aria-label="Miniaturas das fotos"
          className="no-scrollbar mt-3 flex justify-start gap-2 overflow-x-auto pb-1 sm:justify-center"
        >
          {photos.map((item, position) => (
            <li key={`${item.id}-${position}`} className="shrink-0">
              <button
                type="button"
                onClick={() => onSelect(position)}
                aria-label={`Ver foto ${position + 1}: ${item.room}`}
                aria-current={position === index ? "true" : undefined}
                className={cn(
                  "block w-16 overflow-hidden rounded-[2px] border-2 transition-opacity duration-200 sm:w-20",
                  position === index
                    ? "border-sun opacity-100"
                    : "border-transparent opacity-50 hover:opacity-100",
                )}
              >
                <img
                  src={photoUrl(item.id, 200)}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  draggable={false}
                  className="aspect-[4/3] w-full object-cover"
                />
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
