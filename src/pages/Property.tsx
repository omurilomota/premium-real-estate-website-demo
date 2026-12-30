import { useMemo, useState } from "react";
import type { Property as PropertyModel } from "@/data/properties";
import { PropertyGallery } from "@/components/Gallery";
import { Icon } from "@/components/Icons";
import { PropertyCard } from "@/components/PropertyCard";
import { VisitDialog } from "@/components/VisitDialog";
import { Container, buttonClass, textLinkClass } from "@/components/ui";
import { SITE } from "@/data/site";
import { copyText, formatArea, formatPrice, photoUrl, priceSuffix } from "@/lib/format";
import {
  PURPOSE_LABELS,
  TYPE_LABELS,
  areaLabel,
  getProperty,
  relatedProperties,
} from "@/lib/properties";
import { Link, shareUrl } from "@/lib/router";
import { useSeo } from "@/lib/seo";
import { cn } from "@/utils/cn";

const RELATED_SIZES = "(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 100vw";

function buildFicha(property: PropertyModel): { label: string; value: string }[] {
  const rows: { label: string; value: string }[] = [
    { label: "Finalidade", value: PURPOSE_LABELS[property.purpose] },
    { label: "Tipo de imóvel", value: TYPE_LABELS[property.type] },
    { label: "Cidade", value: `${property.city}/${property.state}` },
    { label: "Região", value: property.region },
  ];
  if (property.bedrooms > 0) rows.push({ label: "Quartos", value: String(property.bedrooms) });
  if (property.bathrooms > 0) rows.push({ label: "Banheiros", value: String(property.bathrooms) });
  if (property.parking > 0) rows.push({ label: "Vagas", value: String(property.parking) });
  rows.push({ label: areaLabel(property), value: formatArea(property.area) });
  if (property.landArea) rows.push({ label: "Área do terreno", value: formatArea(property.landArea) });
  rows.push({ label: "Referência", value: property.ref });
  return rows;
}

function PropertyNotFound() {
  useSeo({
    title: `Anúncio não encontrado | ${SITE.name} (demonstração)`,
    description:
      "O anúncio procurado não está disponível nesta demonstração do site da Imobiliária Lua Sol.",
  });

  return (
    <Container className="py-20 md:py-28">
      <h1 className="max-w-[20ch] font-display text-[clamp(2.2rem,4.6vw,3.4rem)] leading-[1.02] tracking-[-0.01em] text-ink">
        Não encontramos este imóvel
      </h1>
      <p className="mt-5 max-w-[52ch] text-[15px] leading-relaxed text-muted">
        O endereço pode estar incompleto ou o anúncio demonstrativo saiu do catálogo. Veja outras
        opções ou fale com a equipe pelo telefone.
      </p>
      <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
        <Link to="/imoveis" className={buttonClass("ink", "lg")}>
          Ver todos os imóveis
          <Icon.ArrowRight className="h-4 w-4" />
        </Link>
        <a href={SITE.phone.href} className={textLinkClass}>
          <Icon.Phone className="h-4 w-4" />
          {SITE.phone.display}
        </a>
      </div>
    </Container>
  );
}

export function PropertyPage({ slug }: { slug: string }) {
  const property = getProperty(slug);
  if (!property) return <PropertyNotFound />;
  return <PropertyDetail key={property.slug} property={property} />;
}

function PropertyDetail({ property }: { property: PropertyModel }) {
  const related = useMemo(() => relatedProperties(property, 3), [property]);
  const [visitOpen, setVisitOpen] = useState(false);
  const [linkCopied, setLinkCopied] = useState<"idle" | "ok" | "error">("idle");

  const ficha = useMemo(() => buildFicha(property), [property]);
  const roomCount = useMemo(
    () => new Set(property.photos.map((photo) => photo.room)).size,
    [property],
  );

  const pageUrl = shareUrl(`/imovel/${property.slug}`);
  const shareMessage = useMemo(
    () =>
      [
        `${property.title} — ${formatPrice(property.price)}${priceSuffix(property.purpose)}`,
        `${property.region}, ${property.city}/${property.state}`,
        `Anúncio demonstrativo (imóvel fictício) · ${SITE.name}`,
        shareUrl(`/imovel/${property.slug}`),
      ].join("\n"),
    [property],
  );
  const whatsappHref = `https://wa.me/?text=${encodeURIComponent(shareMessage)}`;

  useSeo({
    title: `${property.title} — ${property.city}/${property.state} | ${SITE.name} (demonstração)`,
    description: `${TYPE_LABELS[property.type]} para ${
      property.purpose === "venda" ? "comprar" : "alugar"
    } em ${property.city}/${property.state}: ${formatPrice(property.price)}${priceSuffix(
      property.purpose,
    )}. ${property.photos.length} fotos por ambiente, ficha completa. Anúncio demonstrativo.`,
    image: photoUrl(property.photos[0].id, 1200),
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "RealEstateListing",
      name: property.title,
      description: property.description.join(" "),
      url: pageUrl,
      image: property.photos.map((photo) => photoUrl(photo.id, 1200)),
      disambiguatingDescription:
        "Anúncio demonstrativo: imóvel fictício, sem correspondência com propriedades reais e sem disponibilidade para negociação.",
      floorSize: { "@type": "QuantitativeValue", value: property.area, unitCode: "MTK" },
      numberOfRooms: property.bedrooms > 0 ? property.bedrooms : undefined,
      numberOfBathroomsTotal: property.bathrooms > 0 ? property.bathrooms : undefined,
      address: {
        "@type": "PostalAddress",
        addressLocality: property.city,
        addressRegion: property.state,
        addressCountry: "BR",
      },
      offers: {
        "@type": "Offer",
        price: property.price,
        priceCurrency: "BRL",
        businessFunction:
          property.purpose === "venda"
            ? "http://purl.org/goodrelations/v1#Sell"
            : "http://purl.org/goodrelations/v1#LeaseOut",
      },
    },
  });

  async function handleCopyLink() {
    const ok = await copyText(shareUrl(`/imovel/${property.slug}`));
    setLinkCopied(ok ? "ok" : "error");
  }

  return (
    <article className="pb-28 lg:pb-20">
      <Container className="pt-8 md:pt-10">
        <nav aria-label="Trilha de navegação">
          <ol className="flex flex-wrap items-center gap-2 text-[12px] text-muted">
            <li>
              <Link to="/" className="transition-colors duration-200 hover:text-ink">
                Início
              </Link>
            </li>
            <li aria-hidden="true" className="text-muted/50">
              /
            </li>
            <li>
              <Link to="/imoveis" className="transition-colors duration-200 hover:text-ink">
                Imóveis
              </Link>
            </li>
            <li aria-hidden="true" className="text-muted/50">
              /
            </li>
            <li aria-current="page" className="min-w-0 max-w-[26ch] truncate text-ink sm:max-w-[40ch]">
              {property.title}
            </li>
          </ol>
        </nav>

        <header className="mt-6 grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="text-[12.5px] text-muted">
              {PURPOSE_LABELS[property.purpose]} · {TYPE_LABELS[property.type]} · Ref.{" "}
              {property.ref}
            </p>
            <h1 className="mt-3 max-w-[24ch] font-display text-[clamp(2.1rem,4.4vw,3.3rem)] leading-[1] tracking-[-0.015em] text-balance text-ink">
              {property.title}
            </h1>
            <p className="mt-4 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[13.5px] text-muted">
              <span className="inline-flex items-center gap-1.5">
                <Icon.Pin className="h-4 w-4" />
                {property.region}, {property.city}/{property.state}
              </span>
              <span aria-hidden="true" className="text-muted/50">
                ·
              </span>
              <span>
                {property.photos.length} fotos · {roomCount} ambientes
              </span>
            </p>
          </div>

          <div className="lg:col-span-4 lg:text-right">
            <p className="flex items-baseline gap-1.5 lg:justify-end">
              <span className="font-display text-[clamp(2.2rem,4.2vw,3rem)] leading-none text-ink">
                {formatPrice(property.price)}
              </span>
              {property.purpose === "aluguel" && (
                <span className="text-[14px] text-muted">/mês</span>
              )}
            </p>
            <p className="mt-2 text-[12.5px] text-muted">
              {formatArea(property.area)}
              {property.landArea ? ` · terreno de ${formatArea(property.landArea)}` : ""}
            </p>
          </div>
        </header>
      </Container>

      <Container className="mt-8 md:mt-10">
        <PropertyGallery photos={property.photos} title={property.title} />

        <p className="mt-6 flex flex-col gap-2.5 border-l-2 border-sun pl-3.5 sm:flex-row sm:items-start sm:gap-4">
          <span className="inline-flex w-fit shrink-0 items-center rounded-[2px] border border-ink/20 px-2 py-1 text-[10.5px] font-medium uppercase tracking-[0.12em] text-ink/70">
            Anúncio demonstrativo
          </span>
          <span className="max-w-[86ch] text-[12.5px] leading-relaxed text-muted">
            Imóvel fictício, com fotos ilustrativas e sem endereço real. Nenhum contato é enviado
            por esta página — para falar com a imobiliária, ligue para{" "}
            <a
              href={SITE.phone.href}
              className="font-medium text-ink underline decoration-ink/25 underline-offset-2 transition-colors duration-200 hover:decoration-ink"
            >
              {SITE.phone.display}
            </a>
            .
          </span>
        </p>
      </Container>

      <Container className="mt-12 md:mt-16">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-12">
          <div className="order-2 lg:order-1 lg:col-span-8">
            <section aria-labelledby="ficha-title">
              <h2
                id="ficha-title"
                className="font-display text-[clamp(1.7rem,3vw,2.2rem)] leading-[1.05] tracking-[-0.01em] text-ink"
              >
                Ficha do imóvel
              </h2>
              <dl className="mt-5 grid gap-x-10 sm:grid-cols-2">
                {ficha.map((row) => (
                  <div
                    key={row.label}
                    className="flex items-baseline justify-between gap-4 border-b border-line py-2.5 text-[14px]"
                  >
                    <dt className="text-muted">{row.label}</dt>
                    <dd className="text-right font-medium text-ink">{row.value}</dd>
                  </div>
                ))}
              </dl>
            </section>

            <section aria-labelledby="sobre-title" className="mt-12 border-t border-line pt-10">
              <h2
                id="sobre-title"
                className="font-display text-[clamp(1.7rem,3vw,2.2rem)] leading-[1.05] tracking-[-0.01em] text-ink"
              >
                Sobre o imóvel
              </h2>
              {property.description.map((paragraph) => (
                <p
                  key={paragraph.slice(0, 40)}
                  className="mt-4 max-w-[68ch] text-[15.5px] leading-relaxed text-ink/85"
                >
                  {paragraph}
                </p>
              ))}
            </section>

            <section
              aria-labelledby="caracteristicas-title"
              className="mt-12 border-t border-line pt-10"
            >
              <h2
                id="caracteristicas-title"
                className="font-display text-[clamp(1.7rem,3vw,2.2rem)] leading-[1.05] tracking-[-0.01em] text-ink"
              >
                Características
              </h2>
              <ul className="mt-5 grid gap-x-8 sm:grid-cols-2">
                {property.features.map((feature) => (
                  <li
                    key={feature}
                    className="border-b border-line py-2.5 text-[14px] leading-relaxed text-ink/85"
                  >
                    {feature}
                  </li>
                ))}
              </ul>
            </section>

            <section
              aria-labelledby="diferenciais-title"
              className="mt-12 border-t border-line pt-10"
            >
              <h2
                id="diferenciais-title"
                className="font-display text-[clamp(1.7rem,3vw,2.2rem)] leading-[1.05] tracking-[-0.01em] text-ink"
              >
                Diferenciais
              </h2>
              <ul className="mt-5 space-y-3">
                {property.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex gap-3 text-[15px] leading-relaxed text-ink/85"
                  >
                    <span aria-hidden="true" className="mt-[11px] h-px w-3.5 shrink-0 bg-ink/40" />
                    {highlight}
                  </li>
                ))}
              </ul>
            </section>

            <section
              aria-labelledby="localizacao-title"
              className="mt-12 border-t border-line pt-10"
            >
              <h2
                id="localizacao-title"
                className="font-display text-[clamp(1.7rem,3vw,2.2rem)] leading-[1.05] tracking-[-0.01em] text-ink"
              >
                Localização
              </h2>
              <p className="mt-4 flex items-start gap-3 text-[15px] leading-relaxed text-ink/85">
                <Icon.Pin className="mt-1 h-[18px] w-[18px] shrink-0 text-sun-deep" />
                <span className="max-w-[64ch]">
                  <span className="font-medium text-ink">
                    {property.region}, {property.city}/{property.state}
                  </span>
                  <br />
                  Por ser um anúncio demonstrativo, não há endereço real. Em um anúncio oficial, rua,
                  número e ponto de referência são informados no atendimento, junto com o
                  agendamento da visita.
                </span>
              </p>
            </section>
          </div>

          {/* Contato contextualizado */}
          <aside className="order-1 lg:order-2 lg:col-span-4">
            <div className="lg:sticky lg:top-24">
              <div className="border border-line bg-paper p-6">
                <h2 className="font-display text-[1.8rem] leading-[1.05] tracking-[-0.01em] text-ink">
                  Falar sobre este imóvel
                </h2>
                <p className="mt-2.5 text-[13px] leading-relaxed text-muted">
                  Atendimento pela equipe da {SITE.name}, em {SITE.city}. Informe a referência{" "}
                  {property.ref} ao ligar.
                </p>

                <a
                  href={SITE.phone.href}
                  className="mt-5 inline-flex items-center gap-3 text-ink transition-colors duration-200 hover:text-sun-deep"
                >
                  <Icon.Phone className="h-[20px] w-[20px] text-sun-deep" />
                  <span className="font-display text-[1.7rem] leading-none">
                    {SITE.phone.display}
                  </span>
                </a>

                <button
                  type="button"
                  onClick={() => setVisitOpen(true)}
                  className={buttonClass("ink", "lg", "mt-5 w-full")}
                >
                  <Icon.Calendar className="h-[18px] w-[18px]" />
                  Agendar visita
                </button>
                <p className="mt-2.5 text-[11.5px] leading-relaxed text-muted">
                  O formulário de visita é ilustrativo: os dados ficam no seu navegador e nada é
                  enviado.
                </p>

                <div className="mt-5 border-t border-line pt-1.5">
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full items-center justify-between gap-3 py-3 text-left text-[13.5px] font-medium text-ink transition-colors duration-200 hover:text-sun-deep"
                  >
                    <span className="inline-flex items-center gap-2.5">
                      <Icon.Message className="h-[18px] w-[18px] text-sun-deep" />
                      Compartilhar no WhatsApp
                    </span>
                    <Icon.ArrowUpRight className="h-4 w-4 text-muted" />
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyLink}
                    className="flex w-full items-center justify-between gap-3 border-t border-line py-3 text-left text-[13.5px] font-medium text-ink transition-colors duration-200 hover:text-sun-deep"
                  >
                    <span className="inline-flex items-center gap-2.5">
                      {linkCopied === "ok" ? (
                        <Icon.Check className="h-[18px] w-[18px] text-sun-deep" />
                      ) : (
                        <Icon.Copy className="h-[18px] w-[18px] text-sun-deep" />
                      )}
                      {linkCopied === "ok" ? "Link copiado" : "Copiar link do imóvel"}
                    </span>
                    <span aria-live="polite" className="text-[11px] font-normal text-muted">
                      {linkCopied === "error" ? "Não foi possível copiar" : ""}
                    </span>
                  </button>
                </div>
              </div>

              <p className="mt-4 px-1 text-[11.5px] leading-relaxed text-muted">
                O compartilhamento abre o WhatsApp com uma mensagem pronta; o envio é feito por
                você. O link copiado fica na área de transferência.
              </p>
            </div>
          </aside>
        </div>
      </Container>

      <Container className="mt-16 md:mt-24">
        <section
          aria-labelledby="relacionados-title"
          className="border-t border-line pt-12 md:pt-14"
        >
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <h2
              id="relacionados-title"
              className="font-display text-[clamp(1.8rem,3.4vw,2.5rem)] leading-[1.03] tracking-[-0.01em] text-ink"
            >
              Outros imóveis
            </h2>
            <Link to="/imoveis" className={textLinkClass}>
              Ver todos os imóveis
              <Icon.ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-8 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <PropertyCard key={item.slug} property={item} sizes={RELATED_SIZES} />
            ))}
          </div>
        </section>
      </Container>

      {/* Ação rápida no mobile */}
      <div
        className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-paper/95 backdrop-blur-sm lg:hidden"
        style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
      >
        <div className="flex items-center gap-3 px-4 py-3 sm:px-8">
          <div className="min-w-0 flex-1">
            <p className="truncate text-[11px] text-muted">
              {PURPOSE_LABELS[property.purpose]} · Ref. {property.ref}
            </p>
            <p className="flex items-baseline gap-1 truncate">
              <span className="font-display text-[1.15rem] leading-none text-ink sm:text-[1.3rem]">
                {formatPrice(property.price)}
              </span>
              {property.purpose === "aluguel" && (
                <span className="text-[11.5px] text-muted">/mês</span>
              )}
            </p>
          </div>
          <a
            href={SITE.phone.href}
            aria-label={`Ligar para ${SITE.phone.display}`}
            className={buttonClass("outline", "sm", "h-11 w-11 px-0")}
          >
            <Icon.Phone className="h-[18px] w-[18px]" />
          </a>
          <button
            type="button"
            onClick={() => setVisitOpen(true)}
            className={cn(buttonClass("ink", "sm", "h-11"))}
          >
            Agendar visita
          </button>
        </div>
      </div>

      <VisitDialog property={property} open={visitOpen} onClose={() => setVisitOpen(false)} />
    </article>
  );
}
