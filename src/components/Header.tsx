import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/Icons";
import { Logo } from "@/components/Logo";
import { Container } from "@/components/ui";
import { SITE } from "@/data/site";
import { Link, type Route } from "@/lib/router";
import { useModal } from "@/lib/useModal";
import { cn } from "@/utils/cn";

const NAV_ITEMS = [
  { href: "/imoveis", label: "Imóveis" },
  { href: "/imoveis?finalidade=venda", label: "Comprar" },
  { href: "/imoveis?finalidade=aluguel", label: "Alugar" },
  { href: "/imobiliaria", label: "A imobiliária" },
];

const MENU_EXTRA = [
  { href: "/imobiliaria?secao=contato", label: "Contato" },
  { href: "/?secao=proprietarios", label: "Anunciar imóvel" },
];

function isActive(route: Route, href: string): boolean {
  if (href === "/imoveis") return route.path === "/imoveis" && !route.params.get("finalidade");
  if (href === "/imoveis?finalidade=venda") {
    return route.path === "/imoveis" && route.params.get("finalidade") === "venda";
  }
  if (href === "/imoveis?finalidade=aluguel") {
    return route.path === "/imoveis" && route.params.get("finalidade") === "aluguel";
  }
  if (href === "/imobiliaria") return route.path === "/imobiliaria";
  return false;
}

const squareButton =
  "inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[2px] border border-ink/15 text-ink transition-colors duration-200 hover:border-ink hover:bg-ink hover:text-paper";

function MobileMenu({ onClose }: { onClose: () => void }) {
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  useModal({ onClose, containerRef: panelRef, initialFocusRef: closeRef });

  return (
    <div
      ref={panelRef}
      id="menu-mobile"
      role="dialog"
      aria-modal="true"
      aria-label="Menu de navegação"
      className="animate-fade fixed inset-0 z-[70] flex flex-col bg-paper lg:hidden"
    >
      <div className="flex h-16 shrink-0 items-center justify-between border-b border-line px-5 sm:px-8">
        <Logo />
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Fechar menu"
          className={squareButton}
        >
          <Icon.Close />
        </button>
      </div>

      <nav aria-label="Navegação (mobile)" className="flex-1 overflow-y-auto px-5 sm:px-8">
        <ul>
          {[...NAV_ITEMS, ...MENU_EXTRA].map((item) => (
            <li key={item.href} className="border-b border-line">
              <Link
                to={item.href}
                onClick={onClose}
                className="block py-4 font-display text-[1.9rem] leading-none text-ink transition-colors duration-200 hover:text-sun-deep"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <div className="shrink-0 border-t border-line px-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-5 sm:px-8">
        <a href={SITE.phone.href} className="inline-flex items-center gap-3 text-ink">
          <Icon.Phone className="h-[18px] w-[18px] text-sun-deep" />
          <span className="font-display text-[1.6rem] leading-none">{SITE.phone.display}</span>
        </a>
        <p className="mt-2 text-[12.5px] text-muted">
          {SITE.address.street} · {SITE.address.city}/{SITE.address.state}
        </p>
      </div>
    </div>
  );
}

export function Header({ route }: { route: Route }) {
  const [open, setOpen] = useState(false);

  // Fecha o menu sempre que a rota muda.
  useEffect(() => {
    setOpen(false);
  }, [route]);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-paper">
      <Container className="flex h-16 items-center justify-between gap-4 lg:h-[72px]">
        <Link
          to="/"
          aria-label="Imobiliária Lua Sol — página inicial"
          className="rounded-[2px]"
        >
          <Logo />
        </Link>

        <nav aria-label="Navegação principal" className="hidden lg:block">
          <ul className="flex items-center gap-8">
            {NAV_ITEMS.map((item) => {
              const active = isActive(route, item.href);
              return (
                <li key={item.href}>
                  <Link
                    to={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "text-[13.5px] transition-colors duration-200 hover:text-ink",
                      active ? "text-ink" : "text-ink/60",
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-1">
          <a
            href={SITE.phone.href}
            aria-label={`Ligar para ${SITE.phone.display}`}
            className="inline-flex h-11 items-center gap-2 px-2 text-[13px] font-medium text-ink transition-colors duration-200 hover:text-sun-deep"
          >
            <Icon.Phone className="h-[18px] w-[18px]" />
            <span className="hidden md:inline">{SITE.phone.display}</span>
          </a>
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label="Abrir menu"
            className={cn(squareButton, "lg:hidden")}
          >
            <Icon.Menu />
          </button>
        </div>
      </Container>

      {open && <MobileMenu onClose={() => setOpen(false)} />}
    </header>
  );
}
