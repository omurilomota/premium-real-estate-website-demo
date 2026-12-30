import { Icon } from "@/components/Icons";
import { Logo } from "@/components/Logo";
import { Container } from "@/components/ui";
import { SITE } from "@/data/site";
import { Link } from "@/lib/router";

const COLUMNS = [
  {
    title: "Imóveis",
    links: [
      { label: "Todos os imóveis", to: "/imoveis" },
      { label: "À venda", to: "/imoveis?finalidade=venda" },
      { label: "Para alugar", to: "/imoveis?finalidade=aluguel" },
    ],
  },
  {
    title: "Imobiliária Lua Sol",
    links: [
      { label: "Sobre a imobiliária", to: "/imobiliaria" },
      { label: "Serviços", to: "/imobiliaria?secao=servicos" },
      { label: "Contato", to: "/imobiliaria?secao=contato" },
      { label: "Anunciar meu imóvel", to: "/?secao=proprietarios" },
    ],
  },
];

const footerLinkClass =
  "text-[13.5px] text-paper/65 transition-colors duration-200 hover:text-paper";

export function Footer() {
  const scrollToTop = () => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
  };

  return (
    <footer className="on-dark bg-ink text-paper/65">
      <Container className="pb-8 pt-14 lg:pb-10 lg:pt-16">
        <div className="grid gap-10 lg:grid-cols-[1.5fr_0.8fr_1fr_1.1fr]">
          <div>
            <Link
              to="/"
              aria-label="Imobiliária Lua Sol — página inicial"
              className="inline-block rounded-[2px]"
            >
              <Logo tone="light" />
            </Link>
            <p className="mt-5 max-w-[34ch] text-[13.5px] leading-relaxed text-paper/60">
              Compra, venda e locação de imóveis em {SITE.city} e no Oeste Paulista, com
              atendimento próximo desde {SITE.foundedYear}.
            </p>
          </div>

          {COLUMNS.map((column) => (
            <nav key={column.title} aria-label={column.title}>
              <h2 className="text-[12px] text-paper/40">{column.title}</h2>
              <ul className="mt-4 space-y-2.5">
                {column.links.map((link) => (
                  <li key={link.to}>
                    <Link to={link.to} className={footerLinkClass}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div>
            <h2 className="text-[12px] text-paper/40">Atendimento</h2>
            <ul className="mt-4 space-y-3 text-[13.5px]">
              <li>
                <a
                  href={SITE.phone.href}
                  className="inline-flex items-center gap-2 text-paper transition-colors duration-200 hover:text-sun"
                >
                  <Icon.Phone className="h-4 w-4" />
                  {SITE.phone.display}
                </a>
              </li>
              <li className="leading-relaxed text-paper/65">
                {SITE.address.street}
                <br />
                {SITE.address.city}/{SITE.address.state} · CEP {SITE.address.postalCode}
              </li>
              <li>
                <a
                  href={SITE.address.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[13px] text-paper/65 underline decoration-paper/25 underline-offset-4 transition-colors duration-200 hover:text-paper hover:decoration-paper"
                >
                  Abrir no mapa
                  <Icon.ArrowUpRight className="h-4 w-4" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-5 border-t border-paper/10 pt-6 text-[11.5px] leading-relaxed text-paper/40 lg:flex-row lg:items-start lg:justify-between">
          <p className="max-w-[86ch]">
            © {new Date().getFullYear()} {SITE.name}. Site de demonstração: os imóveis exibidos são
            fictícios e as fotografias são ilustrativas (banco de imagens Pexels). Dados
            institucionais e de contato reunidos em fontes públicas, sujeitos a confirmação pela
            imobiliária.
          </p>
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex w-fit shrink-0 items-center gap-2 text-[12px] text-paper/60 transition-colors duration-200 hover:text-paper"
          >
            Voltar ao topo
            <Icon.ArrowDown className="h-4 w-4 rotate-180" />
          </button>
        </div>
      </Container>
    </footer>
  );
}
