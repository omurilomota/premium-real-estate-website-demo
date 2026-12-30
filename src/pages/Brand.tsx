import { Icon } from "@/components/Icons";
import { SmartImage } from "@/components/SmartImage";
import { Container, buttonClass, textLinkClass } from "@/components/ui";
import type { Photo } from "@/data/properties";
import { SITE } from "@/data/site";
import { photoUrl } from "@/lib/format";
import { Link } from "@/lib/router";
import { useSeo } from "@/lib/seo";
import { cn } from "@/utils/cn";

const BRAND_PHOTO: Photo = {
  id: 7546776,
  room: "Varanda",
  alt: "Varanda residencial coberta com mesa de jantar e poltronas, voltada para o gramado",
};

const SERVICES = [
  {
    title: "Compra e venda",
    text: "Intermediação de casas, sobrados, apartamentos, terrenos, chácaras e salas comerciais.",
  },
  {
    title: "Locação",
    text: "Captação, análise de cadastro e contrato de imóveis residenciais e comerciais.",
  },
  {
    title: "Financiamento e regularização",
    text: "Apoio na documentação e nas etapas bancárias do financiamento.",
  },
  {
    title: "Avaliação e vistorias",
    text: "Avaliação de imóveis e vistorias de entrada e de saída na locação.",
  },
  {
    title: "Administração de locação",
    text: "Administração de aluguéis e acompanhamento de contratos.",
  },
  {
    title: "Consultoria imobiliária",
    text: "Orientação para decidir entre comprar, vender, alugar ou investir.",
  },
];

/**
 * Página da imobiliária: história, serviços e escritório.
 * Fica separada do catálogo e da página inicial para que a oferta (os imóveis)
 * e a apresentação da empresa não se misturem.
 */
export function Brand() {
  useSeo({
    title: `A Imobiliária Lua Sol | ${SITE.city}/${SITE.state}`,
    description: `História, serviços e contato da Imobiliária Lua Sol, de ${SITE.city}/${SITE.state}: atendimento em compra, venda e locação de imóveis desde ${SITE.foundedYear}. Página de demonstração.`,
    image: photoUrl(BRAND_PHOTO.id, 1200),
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "AboutPage",
      name: `A Imobiliária Lua Sol`,
      description: `História e serviços da Imobiliária Lua Sol, em ${SITE.city}/${SITE.state}.`,
      mainEntity: {
        "@type": "RealEstateAgent",
        name: SITE.name,
        telephone: "+55-18-3841-1132",
        foundingDate: String(SITE.foundedYear),
        founder: { "@type": "Person", name: SITE.founder },
        address: {
          "@type": "PostalAddress",
          streetAddress: SITE.address.street,
          addressLocality: SITE.address.city,
          addressRegion: SITE.address.state,
          postalCode: SITE.address.postalCode,
          addressCountry: "BR",
        },
      },
    },
  });

  return (
    <article>
      <Container className="pb-8 pt-8 md:pt-10">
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
            <li aria-current="page" className="text-ink">
              A imobiliária
            </li>
          </ol>
        </nav>

        <div className="mt-8 grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <h1 className="font-display text-[clamp(2.5rem,5.4vw,4rem)] leading-[0.98] tracking-[-0.015em] text-ink">
              A Imobiliária Lua Sol
            </h1>
          </div>
          <p className="text-[15px] leading-relaxed text-muted lg:col-span-4">
            Uma imobiliária de {SITE.city}, com atendimento próximo desde {SITE.foundedYear}.
          </p>
        </div>
      </Container>

      <Container>
        <figure>
          <SmartImage
            photo={BRAND_PHOTO}
            className="aspect-[16/9] md:aspect-[21/9]"
            width={1600}
            widths={[768, 1080, 1440, 1920]}
            sizes="(min-width: 1400px) 1264px, 100vw"
          />
          <figcaption className="mt-2.5 text-[11.5px] text-muted">
            Imagem ilustrativa — varanda residencial. Banco de imagens Pexels.
          </figcaption>
        </figure>
      </Container>

      <Container className="pb-20 pt-14 md:pb-24 md:pt-20">
        {/* HISTÓRIA */}
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
          <section id="historia" className="scroll-mt-24 lg:col-span-7">
            <h2 className="font-display text-[clamp(1.9rem,3.4vw,2.6rem)] leading-[1.03] tracking-[-0.01em] text-ink">
              História
            </h2>
            <p className="mt-5 max-w-[66ch] text-[15.5px] leading-relaxed text-ink/85">
              A Imobiliária Lua Sol foi fundada em {SITE.foundedYear}, em {SITE.city}, por{" "}
              {SITE.founder}. Desde então, atua na intermediação da compra, da venda e da locação de
              imóveis na cidade e na região.
            </p>
            <p className="mt-4 max-w-[66ch] text-[15.5px] leading-relaxed text-ink/85">
              Em seus canais públicos, a empresa divulga mais de 400 casas locadas e 1.000 vendas
              realizadas, além do slogan “{SITE.slogan}”.
            </p>
            <p className="mt-4 max-w-[66ch] text-[15.5px] leading-relaxed text-ink/85">
              O trabalho reúne compra e venda, locação, financiamento, regularização, avaliação e
              administração de imóveis, com atendimento no escritório da {SITE.address.street}, em{" "}
              {SITE.city}.
            </p>
            <p className="mt-6 max-w-[66ch] border-l-2 border-sun pl-3 text-[12px] leading-relaxed text-muted">
              Informações institucionais reunidas em fontes públicas (site da empresa e guias
              comerciais locais) e sujeitas a confirmação pela imobiliária.
            </p>
          </section>

          <aside className="lg:col-span-4 lg:col-start-9" aria-label="Números divulgados pela empresa">
            <dl className="border-t border-line">
              {SITE.numbers.map((item) => (
                <div key={item.label} className="border-b border-line py-4">
                  <dt className="text-[12px] text-muted">{item.label}</dt>
                  <dd className="mt-1 font-display text-[clamp(2rem,3.2vw,2.6rem)] leading-none text-ink">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 text-[11.5px] leading-relaxed text-muted">
              *Números divulgados pela própria imobiliária em seus canais públicos. Não foram
              conferidos de forma independente.
            </p>
          </aside>
        </div>

        {/* SERVIÇOS */}
        <section
          id="servicos"
          className="mt-16 scroll-mt-24 border-t border-line pt-12 md:mt-20 md:pt-14"
        >
          <div className="grid gap-4 lg:grid-cols-12">
            <h2 className="font-display text-[clamp(1.9rem,3.4vw,2.6rem)] leading-[1.03] tracking-[-0.01em] text-ink lg:col-span-5">
              Serviços
            </h2>
            <p className="max-w-[46ch] text-[14.5px] leading-relaxed text-muted lg:col-span-6 lg:col-start-7 lg:pt-2">
              Serviços informados pela própria imobiliária em seus canais. As condições de cada
              atendimento são apresentadas pela equipe.
            </p>
          </div>

          <div className="mt-8 grid gap-x-10 md:grid-cols-2">
            {SERVICES.map((service) => (
              <div key={service.title} className="border-t border-line py-5">
                <h3 className="text-[15.5px] font-medium text-ink">{service.title}</h3>
                <p className="mt-1.5 max-w-[54ch] text-[14px] leading-relaxed text-muted">
                  {service.text}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ESCRITÓRIO E CONTATO */}
        <section
          id="contato"
          className="mt-16 scroll-mt-24 border-t border-line pt-12 md:mt-20 md:pt-14"
        >
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-6">
              <h2 className="font-display text-[clamp(1.9rem,3.4vw,2.6rem)] leading-[1.03] tracking-[-0.01em] text-ink">
                Escritório e contato
              </h2>
              <p className="mt-5 max-w-[48ch] text-[15px] leading-relaxed text-muted">
                O atendimento é feito no escritório da imobiliária, em {SITE.city}, e pelo telefone.
                Ligue antes de ir para confirmar o horário.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4">
                <a href={SITE.phone.href} className={buttonClass("ink", "lg")}>
                  <Icon.Phone className="h-[18px] w-[18px]" />
                  {SITE.phone.display}
                </a>
                <Link to="/imoveis" className={textLinkClass}>
                  Ver imóveis demonstrados
                  <Icon.ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 lg:col-start-8">
              <dl className="border-t border-line text-[14.5px]">
                <div className="flex justify-between gap-6 border-b border-line py-3.5">
                  <dt className="shrink-0 text-muted">Endereço</dt>
                  <dd className="text-right text-ink">
                    {SITE.address.street}, {SITE.address.city}/{SITE.address.state}
                    <br />
                    CEP {SITE.address.postalCode}
                  </dd>
                </div>
                <div className="flex justify-between gap-6 border-b border-line py-3.5">
                  <dt className="shrink-0 text-muted">Telefone</dt>
                  <dd className="text-right text-ink">
                    <a href={SITE.phone.href} className="underline decoration-ink/25 underline-offset-4 hover:decoration-ink">
                      {SITE.phone.display}
                    </a>
                  </dd>
                </div>
                <div className="flex justify-between gap-6 border-b border-line py-3.5">
                  <dt className="shrink-0 text-muted">Atendimento</dt>
                  <dd className="text-right text-ink">Confirmar horário pelo telefone</dd>
                </div>
                <div className="flex justify-between gap-6 border-b border-line py-3.5">
                  <dt className="shrink-0 text-muted">Mapa</dt>
                  <dd className="text-right">
                    <a
                      href={SITE.address.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={cn(textLinkClass)}
                    >
                      Abrir no mapa
                      <Icon.ArrowUpRight className="h-4 w-4" />
                    </a>
                  </dd>
                </div>
              </dl>

              <p className="mt-5 text-[11.5px] leading-relaxed text-muted">
                Endereço e telefone reunidos em fontes públicas e sujeitos a confirmação. Este site
                é uma demonstração: não há envio de mensagens, agendamentos ou cadastro de
                contatos.
              </p>
            </div>
          </div>
        </section>
      </Container>
    </article>
  );
}
