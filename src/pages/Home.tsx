import { Icon } from "@/components/Icons";
import { PropertyCard } from "@/components/PropertyCard";
import { PropertyExplorer } from "@/components/PropertyExplorer";
import { SearchCard } from "@/components/SearchCard";
import { SmartImage } from "@/components/SmartImage";
import { Container, buttonClass, textLinkClass } from "@/components/ui";
import type { Photo } from "@/data/properties";
import { SITE } from "@/data/site";
import { photoUrl } from "@/lib/format";
import { featuredProperties, purposeCount } from "@/lib/properties";
import { Link } from "@/lib/router";
import { useSeo } from "@/lib/seo";
import { cn } from "@/utils/cn";

const HERO_PHOTO: Photo = {
  id: 38954516,
  room: "Fachada",
  alt: "Fachada de casa colonial com palmeiras em Natal, Brasil, durante o dia",
};
const BUY_PHOTO: Photo = {
  id: 40536058,
  room: "Fachada",
  alt: "Bela fachada amarela de casa com arquitetura tradicional em Alfredo Wagner, Santa Catarina",
};
const RENT_PHOTO: Photo = {
  id: 30628747,
  room: "Cozinha",
  alt: "Cozinha com elementos de madeira e decoração moderna no Espírito Santo, Brasil",
};

const OWNER_STEPS = [
  {
    title: "Avaliação do imóvel",
    text: "Visita ao imóvel e leitura do mercado para chegar a um preço justo.",
  },
  {
    title: "Anúncio e divulgação",
    text: "Fotos cuidadas, ficha completa e apresentação a quem procura na região.",
  },
  {
    title: "Visitas, proposta e contrato",
    text: "Acompanhamento das visitas, da negociação e da documentação até a assinatura.",
  },
];

function PathCard({
  photo,
  title,
  text,
  count,
  cta,
  to,
}: {
  photo: Photo;
  title: string;
  text: string;
  count: number;
  cta: string;
  to: string;
}) {
  return (
    <Link to={to} className="group block">
      <SmartImage
        photo={photo}
        className="aspect-[16/10]"
        width={1080}
        widths={[480, 768, 1080, 1400]}
        sizes="(min-width: 768px) 46vw, 100vw"
        imgClassName="transition-transform duration-500 ease-out group-hover:scale-[1.02]"
      />
      <div className="mt-5 flex items-start justify-between gap-5">
        <div>
          <h3 className="font-display text-[clamp(1.6rem,2.6vw,2rem)] leading-none text-ink">
            {title}
          </h3>
          <p className="mt-2.5 max-w-[44ch] text-[14px] leading-relaxed text-muted">{text}</p>
        </div>
        <Icon.ArrowRight className="mt-1.5 h-5 w-5 shrink-0 text-ink transition-transform duration-300 ease-soft group-hover:translate-x-1" />
      </div>
      <p className="mt-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-t border-line pt-3 text-[13px]">
        <span className="font-medium text-ink">{cta}</span>
        <span className="text-[12px] text-muted">{count} anúncios demonstrativos</span>
      </p>
    </Link>
  );
}

export function Home() {
  const featured = featuredProperties();
  const tourProperty = featured[0];
  const saleCount = purposeCount("venda");
  const rentCount = purposeCount("aluguel");

  useSeo({
    title: `${SITE.name} · Imóveis em ${SITE.city}/${SITE.state}`,
    description: `Imóveis para comprar e alugar em ${SITE.city} e região: casas, sobrados, apartamentos, terrenos e chácaras. Site de demonstração com anúncios fictícios e fotos ilustrativas.`,
    image: photoUrl(HERO_PHOTO.id, 1200),
  });

  return (
    <>
      {/* HERO */}
      <section className="relative isolate overflow-hidden bg-ink">
        <div className="absolute inset-0">
          <SmartImage
            photo={HERO_PHOTO}
            className="absolute inset-0 h-full w-full"
            width={1600}
            widths={[768, 1080, 1440, 1920]}
            sizes="100vw"
            priority
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[linear-gradient(180deg,rgba(20,24,27,0.55)_0%,rgba(20,24,27,0.22)_34%,rgba(20,24,27,0.86)_100%)]"
          />
        </div>

        <Container className="relative">
          <div className="flex min-h-[58svh] flex-col justify-end pb-28 pt-14 md:min-h-[70svh] md:pb-36 md:pt-24">
            <p className="text-[12.5px] text-paper/75">
              {SITE.name} · {SITE.city}, {SITE.state}
            </p>
            <h1 className="mt-4 max-w-[22ch] font-display text-[clamp(2.3rem,5.4vw,4.3rem)] leading-[0.98] tracking-[-0.015em] text-paper">
              Imóveis para comprar e alugar em Junqueirópolis e região.
            </h1>
            <p className="mt-5 max-w-[50ch] text-[15px] leading-relaxed text-paper/80 md:text-[16px]">
              Casas, sobrados, apartamentos, terrenos e chácaras, com o atendimento da equipe da
              Lua Sol.
            </p>
          </div>
        </Container>
      </section>

      {/* BUSCA */}
      <div className="relative z-10 -mt-14 md:-mt-20">
        <Container>
          <SearchCard />
        </Container>
      </div>

      {/* DESTAQUES */}
      <section id="destaques" className="scroll-mt-24 pb-16 pt-16 md:pb-24 md:pt-24">
        <Container>
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <h2 className="max-w-[20ch] font-display text-[clamp(2rem,4vw,3.1rem)] leading-[1.02] tracking-[-0.01em] text-ink">
              Imóveis em destaque
            </h2>
            <div className="md:max-w-[27rem]">
              <p className="text-[14px] leading-relaxed text-muted">
                Anúncios demonstrativos, cada um com página própria, fotos por ambiente e ficha
                completa.
              </p>
              <Link to="/imoveis" className={cn(textLinkClass, "mt-3")}>
                Ver catálogo completo
                <Icon.ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="mt-10 grid gap-x-8 gap-y-12 md:grid-cols-2 lg:mt-12 lg:grid-cols-12">
            {featured[0] && (
              <div className="md:col-span-2 lg:col-span-7">
                <PropertyCard
                  property={featured[0]}
                  imageAspect="aspect-[4/3] lg:aspect-[16/11]"
                  sizes="(min-width: 1024px) 58vw, 100vw"
                />
              </div>
            )}
            {featured.slice(1, 5).map((property) => (
              <div
                key={property.slug}
                className={cn("lg:col-span-4", property.order === 2 && "lg:col-span-5")}
              >
                <PropertyCard property={property} />
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* EXPLORAR */}
      {tourProperty && (
        <section id="explorar" className="scroll-mt-24 border-y border-line bg-sand py-16 md:py-24">
          <Container>
            <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
              <h2 className="max-w-[20ch] font-display text-[clamp(2rem,4vw,3.1rem)] leading-[1.02] tracking-[-0.01em] text-ink">
                Explore a casa por dentro
              </h2>
              <p className="max-w-[34rem] text-[14px] leading-relaxed text-muted">
                Escolha um ambiente para ver as fotos do imóvel em destaque, da fachada à área
                externa. O anúncio é demonstrativo e as imagens são ilustrativas.
              </p>
            </div>
            <div className="mt-10">
              <PropertyExplorer property={tourProperty} />
            </div>
          </Container>
        </section>
      )}

      {/* COMPRAR OU ALUGAR */}
      <section id="comprar-alugar" className="scroll-mt-24 py-16 md:py-24">
        <Container>
          <h2 className="max-w-[18ch] font-display text-[clamp(2rem,4vw,3.1rem)] leading-[1.02] tracking-[-0.01em] text-ink">
            Comprar ou alugar
          </h2>
          <div className="mt-10 grid gap-x-8 gap-y-12 md:grid-cols-2 lg:gap-x-10">
            <PathCard
              photo={BUY_PHOTO}
              title="Imóveis à venda"
              text="Casas, sobrados, apartamentos, terrenos e chácaras em Junqueirópolis, Dracena e Tupi Paulista."
              count={saleCount}
              cta="Ver imóveis à venda"
              to="/imoveis?finalidade=venda"
            />
            <PathCard
              photo={RENT_PHOTO}
              title="Imóveis para alugar"
              text="Casas, sobrados e apartamentos para locação, com contrato e administração acompanhados pela imobiliária."
              count={rentCount}
              cta="Ver imóveis para alugar"
              to="/imoveis?finalidade=aluguel"
            />
          </div>
        </Container>
      </section>

      {/* PROPRIETÁRIOS */}
      <section id="proprietarios" className="scroll-mt-24 border-t border-line py-16 md:py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-6">
              <h2 className="max-w-[18ch] font-display text-[clamp(2rem,4vw,3.1rem)] leading-[1.02] tracking-[-0.01em] text-ink">
                Quer vender ou alugar seu imóvel?
              </h2>
              <p className="mt-5 max-w-[48ch] text-[15px] leading-relaxed text-muted">
                A Lua Sol avalia, anuncia e acompanha o seu imóvel até a assinatura do contrato.
                Fale com a equipe pelo telefone {SITE.phone.display}.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4">
                <a href={SITE.phone.href} className={buttonClass("ink", "lg")}>
                  <Icon.Phone className="h-[18px] w-[18px]" />
                  Falar sobre meu imóvel
                </a>
                <Link to="/imobiliaria" className={textLinkClass}>
                  Conhecer a imobiliária
                  <Icon.ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 lg:col-start-8">
              <ol className="border-t border-line">
                {OWNER_STEPS.map((step, index) => (
                  <li key={step.title} className="flex gap-5 border-b border-line py-4">
                    <span className="w-6 shrink-0 pt-0.5 text-[12px] tabular-nums text-muted">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="text-[15px] font-medium text-ink">{step.title}</h3>
                      <p className="mt-1 max-w-[46ch] text-[13.5px] leading-relaxed text-muted">
                        {step.text}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </Container>
      </section>

      {/* IMOBILIÁRIA + CONTATO */}
      <section id="imobiliaria" className="on-dark scroll-mt-24 bg-graphite text-paper">
        <Container className="py-16 md:py-20">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-7">
              <h2 className="font-display text-[clamp(2rem,4vw,3rem)] leading-[1.02] tracking-[-0.01em]">
                A Imobiliária Lua Sol
              </h2>
              <p className="mt-5 max-w-[54ch] text-[15px] leading-relaxed text-paper/70">
                Desde {SITE.foundedYear}, em {SITE.city}, a Lua Sol atua na compra, venda e locação
                de imóveis, com atendimento de {SITE.founder} e equipe.
              </p>

              <dl className="mt-8 flex flex-wrap gap-x-12 gap-y-6">
                {SITE.numbers.map((item) => (
                  <div key={item.label}>
                    <dt className="text-[12px] text-paper/45">{item.label}</dt>
                    <dd className="mt-1 font-display text-[1.9rem] leading-none text-paper">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>
              <p className="mt-4 max-w-[60ch] text-[11.5px] leading-relaxed text-paper/40">
                *Ano de fundação e números divulgados pela própria imobiliária em seus canais
                públicos, sujeitos a confirmação.
              </p>

              <Link
                to="/imobiliaria"
                className={cn(textLinkClass, "mt-7 text-paper decoration-paper/30 hover:decoration-paper")}
              >
                História e serviços da imobiliária
                <Icon.ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div id="contato" className="scroll-mt-28 lg:col-span-4 lg:col-start-9">
              <h3 className="font-display text-[1.9rem] leading-none">Contato</h3>
              <a
                href={SITE.phone.href}
                className="mt-4 inline-flex items-center gap-3 text-paper transition-colors duration-200 hover:text-sun"
              >
                <Icon.Phone className="h-[20px] w-[20px] text-sun" />
                <span className="font-display text-[1.9rem] leading-none">
                  {SITE.phone.display}
                </span>
              </a>
              <p className="mt-5 text-[14px] leading-relaxed text-paper/70">
                {SITE.address.street}
                <br />
                {SITE.address.city}/{SITE.address.state} · CEP {SITE.address.postalCode}
              </p>
              <a
                href={SITE.address.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-1.5 text-[13px] text-paper/70 underline decoration-paper/25 underline-offset-4 transition-colors duration-200 hover:text-paper hover:decoration-paper"
              >
                Abrir no mapa
                <Icon.ArrowUpRight className="h-4 w-4" />
              </a>
              <p className="mt-5 max-w-[36ch] text-[12px] leading-relaxed text-paper/45">
                Confirme o horário de atendimento pelo telefone antes de ir ao escritório. Esta
                página não envia mensagens nem registra contatos.
              </p>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
