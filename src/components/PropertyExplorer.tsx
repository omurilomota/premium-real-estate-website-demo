import { useMemo, useState } from "react";
import type { Property } from "@/data/properties";
import { Icon } from "@/components/Icons";
import { PropertyFeatures } from "@/components/PropertyCard";
import { SmartImage } from "@/components/SmartImage";
import { textLinkClass } from "@/components/ui";
import { formatPrice } from "@/lib/format";
import { PURPOSE_LABELS, groupPhotosByRoom } from "@/lib/properties";
import { Link } from "@/lib/router";
import { cn } from "@/utils/cn";

const control =
  "inline-flex h-11 w-11 items-center justify-center rounded-[2px] border border-ink/10 bg-paper/95 text-ink transition-colors duration-200 hover:bg-paper";

/**
 * Exploração da casa por ambientes, usada na página inicial.
 * O visitante escolhe um ambiente (fachada, sala, cozinha, suíte, área
 * externa…) e vê a foto correspondente; as setas percorrem todas as fotos.
 */
export function PropertyExplorer({ property }: { property: Property }) {
  const photos = property.photos;
  const groups = useMemo(() => groupPhotosByRoom(photos), [photos]);

  const [index, setIndex] = useState(0);
  const photo = photos[index];
  const total = photos.length;
  const activeRoom = groups.find((group) => group.indexes.includes(index))?.room;

  const step = (delta: number) => setIndex((current) => (current + delta + total) % total);

  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
      <div className="lg:col-span-8">
        <div className="relative bg-sand">
          <SmartImage
            key={photo.id}
            photo={photo}
            className="aspect-[4/3] md:aspect-[16/10]"
            width={1280}
            widths={[480, 768, 1080, 1400]}
            sizes="(min-width: 1024px) 60vw, 100vw"
            imgClassName="animate-fade"
          />

          {total > 1 && (
            <div className="absolute bottom-3 right-3 flex gap-2">
              <button
                type="button"
                onClick={() => step(-1)}
                aria-label="Foto anterior"
                className={control}
              >
                <Icon.ChevronLeft />
              </button>
              <button
                type="button"
                onClick={() => step(1)}
                aria-label="Próxima foto"
                className={control}
              >
                <Icon.ChevronRight />
              </button>
            </div>
          )}
        </div>

        <div className="mt-3 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
          <p className="max-w-[74ch] text-[12.5px] leading-relaxed text-muted">
            <span className="font-medium text-ink">{photo.room}</span> — {photo.alt}
          </p>
          <p className="shrink-0 text-[12px] tabular-nums text-muted" aria-live="polite">
            {index + 1} de {total}
          </p>
        </div>
      </div>

      <div className="lg:col-span-4">
        <p className="text-[12px] text-muted">Ambientes</p>
        <ul className="mt-2.5 flex flex-wrap gap-x-5 gap-y-2 lg:mt-3 lg:flex-col lg:gap-y-0">
          {groups.map((group) => {
            const active = group.room === activeRoom;
            return (
              <li key={group.room} className="lg:border-b lg:border-line lg:last:border-b-0">
                <button
                  type="button"
                  onClick={() => setIndex(group.indexes[0])}
                  aria-pressed={active}
                  className={cn(
                    "py-0.5 text-left text-[13.5px] transition-colors duration-200 lg:w-full lg:py-2.5",
                    active ? "text-ink lg:font-medium" : "text-muted hover:text-ink",
                  )}
                >
                  {group.room}
                  {group.indexes.length > 1 && (
                    <span className="ml-1.5 text-[12px] text-muted">{group.indexes.length}</span>
                  )}
                </button>
              </li>
            );
          })}
        </ul>

        <div className="mt-7 lg:mt-8">
          <h3 className="font-display text-[1.5rem] leading-[1.15] tracking-[-0.005em] text-ink">
            {property.title}
          </h3>
          <p className="mt-1.5 text-[13px] text-muted">
            {PURPOSE_LABELS[property.purpose]} · {property.region}, {property.city}/
            {property.state}
          </p>
          <p className="mt-3 flex items-baseline gap-1.5">
            <span className="font-display text-[1.7rem] leading-none text-ink">
              {formatPrice(property.price)}
            </span>
            {property.purpose === "aluguel" && (
              <span className="text-[12.5px] text-muted">/mês</span>
            )}
          </p>
          <PropertyFeatures property={property} className="mt-3" />
          <Link to={`/imovel/${property.slug}`} className={cn(textLinkClass, "mt-5")}>
            Ver o imóvel completo
            <Icon.ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
