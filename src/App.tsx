import { useEffect, useRef, type ReactNode } from "react";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Icon } from "@/components/Icons";
import { Container, buttonClass } from "@/components/ui";
import { SITE } from "@/data/site";
import { Link, useRoute, type Route } from "@/lib/router";
import { useSeo } from "@/lib/seo";
import { Brand } from "@/pages/Brand";
import { Catalog } from "@/pages/Catalog";
import { Home } from "@/pages/Home";
import { PropertyPage } from "@/pages/Property";

/**
 * Rola a página a cada mudança de rota e trata links com "?secao=", usados
 * para apontar de qualquer página para uma seção (ex.: "/imobiliaria?secao=contato").
 */
function useScrollBehavior(route: Route) {
  const previousPath = useRef(route.path);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const section = route.params.get("secao");

    if (section) {
      previousPath.current = route.path;
      const frame = requestAnimationFrame(() => {
        document
          .getElementById(section)
          ?.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
      });
      return () => cancelAnimationFrame(frame);
    }

    if (previousPath.current !== route.path) {
      window.scrollTo({ top: 0, left: 0, behavior: "auto" });
      previousPath.current = route.path;
    }
  }, [route]);
}

function parseSlug(path: string): string {
  try {
    return decodeURIComponent(path.slice("/imovel/".length));
  } catch {
    return "";
  }
}

function NotFoundPage() {
  useSeo({
    title: `Página não encontrada | ${SITE.name} (demonstração)`,
    description:
      "O endereço procurado não existe nesta demonstração do site da Imobiliária Lua Sol, de Junqueirópolis/SP.",
  });

  return (
    <Container className="py-20 md:py-28">
      <h1 className="max-w-[18ch] font-display text-[clamp(2.3rem,4.8vw,3.6rem)] leading-[1.02] tracking-[-0.01em] text-ink">
        Esta página não existe
      </h1>
      <p className="mt-5 max-w-[48ch] text-[15px] leading-relaxed text-muted">
        O endereço pode estar incompleto. Volte ao início ou veja os imóveis da demonstração.
      </p>
      <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
        <Link to="/" className={buttonClass("ink", "lg")}>
          Voltar ao início
        </Link>
        <Link
          to="/imoveis"
          className="inline-flex items-center gap-2 text-[13px] font-medium text-ink underline decoration-ink/25 underline-offset-4 transition-colors duration-200 hover:decoration-ink"
        >
          Ver imóveis
          <Icon.ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </Container>
  );
}

export default function App() {
  const route = useRoute();
  useScrollBehavior(route);

  let page: ReactNode;
  if (route.path === "/") {
    page = <Home />;
  } else if (route.path === "/imoveis") {
    page = <Catalog params={route.params} />;
  } else if (route.path === "/imobiliaria") {
    page = <Brand />;
  } else if (route.path.startsWith("/imovel/")) {
    page = <PropertyPage slug={parseSlug(route.path)} />;
  } else {
    page = <NotFoundPage />;
  }

  return (
    <div className="flex min-h-svh flex-col bg-paper">
      <a
        href="#conteudo"
        className="skip-link"
        onClick={(event) => {
          // A navegação usa hash, então o link precisa de tratamento próprio.
          event.preventDefault();
          const main = document.getElementById("conteudo");
          if (!main) return;
          main.focus({ preventScroll: true });
          main.scrollIntoView({ block: "start" });
        }}
      >
        Pular para o conteúdo
      </a>

      <div className="bg-ink text-paper/70">
        <Container className="py-2 text-center text-[11px] leading-snug tracking-[0.02em]">
          Site de demonstração — imóveis fictícios e imagens ilustrativas
        </Container>
      </div>

      <Header route={route} />

      <main id="conteudo" tabIndex={-1} className="flex-1 focus:outline-none">
        {page}
      </main>

      <Footer />
    </div>
  );
}
