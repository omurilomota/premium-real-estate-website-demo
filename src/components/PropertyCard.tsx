import type { ReactNode } from "react";
import type { Property } from "@/data/properties";
import { Icon } from "@/components/Icons";
import { SmartImage } from "@/components/SmartImage";
import { DemoTag } from "@/components/ui";
import { formatArea, formatPrice } from "@/lib/format";
import { PURPOSE_LABELS, TYPE_LABELS } from "@/lib/properties";
import { Link } from "@/lib/router";
import { cn } from "@/utils/cn";

/** Linha de características (quartos, banheiros, vagas e área), sem itens zerados. */
export function PropertyFeatures({
  property,
  className,
  tone = "dark",
}: {
  property: Property;
  className?: string;
  tone?: "dark" | "light";
}) {
  const items: { key: string; icon: ReactNode; label: string }[] = [];

  if (property.bedrooms > 0) {
    items.push({
      key: "quartos",
      icon: <Icon.Bed className="h-[17px] w-[17px]" />,
      label: `${property.bedrooms} ${property.bedrooms === 1 ? "quarto" : "quartos"}`,
    });
  }
  if (property.bathrooms > 0) {
    items.push({
      key: "banheiros",
      icon: <Icon.Bath className="h-[17px] w-[17px]" />,
      label: `${property.bathrooms} ${property.bathrooms === 1 ? "banheiro" : "banheiros"}`,
    });
  }
  if (property.parking > 0) {
    items.push({
      key: "vagas",
      icon: <Icon.Car className="h-[17px] w-[17px]" />,
      label: `${property.parking} ${property.parking === 1 ? "vaga" : "vagas"}`,
    });
  }
  items.push({
    key: "area",
    icon: <Icon.Area className="h-[17px] w-[17px]" />,
    label: formatArea(property.area),
  });

  return (
    <ul
      className={cn(
        "flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[12.5px]",
        tone === "light" ? "text-paper/70" : "text-muted",
        className,
      )}
    >
      {items.map((item) => (
        <li key={item.key} className="flex items-center gap-1.5 whitespace-nowrap">
          {item.icon}
          <span>{item.label}</span>
        </li>
      ))}
    </ul>
  );
}

type PropertyCardProps = {
  property: Property;
  className?: string;
  imageAspect?: string;
  priority?: boolean;
  sizes?: string;
};

/**
 * Card editorial de imóvel. O título é o único link e se estende por todo o
 * card (padrão "stretched link"), mantendo um único alvo de clique e de foco.
 */
export function PropertyCard({
  property,
  className,
  imageAspect = "aspect-[4/3]",
  priority = false,
  sizes = "(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 100vw",
}: PropertyCardProps) {
  const photo = property.photos[0];
  const roomCount = new Set(property.photos.map((item) => item.room)).size;

  return (
    <article className={cn("group relative flex h-full flex-col", className)}>
      <div className="relative overflow-hidden bg-sand">
        <SmartImage
          photo={photo}
          className={imageAspect}
          width={900}
          widths={[400, 640, 900, 1200]}
          sizes={sizes}
          priority={priority}
          imgClassName="transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
        <DemoTag className="absolute left-3 top-3" />
      </div>

      <div className="mt-4 flex flex-1 flex-col">
        <p className="text-[12px] text-muted">
          {PURPOSE_LABELS[property.purpose]} · {TYPE_LABELS[property.type]}
        </p>

        <h3 className="mt-1.5 font-display text-[1.4rem] leading-[1.18] tracking-[-0.005em] text-ink">
          <Link
            to={`/imovel/${property.slug}`}
            className="decoration-ink/40 underline-offset-[6px] outline-none group-hover:underline focus-visible:after:rounded-[2px] focus-visible:after:ring-2 focus-visible:after:ring-ink/70 focus-visible:after:ring-offset-4 focus-visible:after:ring-offset-paper focus-visible:after:content-[''] after:absolute after:inset-0"
          >
            {property.title}
          </Link>
        </h3>

        <p className="mt-1.5 text-[13px] text-muted">
          {property.region}, {property.city}/{property.state}
        </p>

        <PropertyFeatures property={property} className="mt-3" />

        <div className="mt-auto flex items-end justify-between gap-4 pt-5">
          <p className="flex items-baseline gap-1">
            <span className="font-display text-[1.45rem] leading-none text-ink">
              {formatPrice(property.price)}
            </span>
            {property.purpose === "aluguel" && (
              <span className="text-[12px] text-muted">/mês</span>
            )}
          </p>
          <p className="shrink-0 text-[12px] text-muted">
            {property.photos.length} fotos · {roomCount} ambientes
          </p>
        </div>
      </div>
    </article>
  );
}
