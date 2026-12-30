import { useEffect, useState, type AnchorHTMLAttributes, type ReactNode } from "react";

/**
 * Roteador mínimo baseado em hash.
 * Escolhido de propósito: funciona em qualquer hospedagem estática (inclusive
 * abrindo o HTML direto) e deixa os links prontos para compartilhar no WhatsApp.
 *
 * Rotas: "#/", "#/imoveis?finalidade=venda", "#/imovel/<slug>"
 */
export type Route = {
  path: string;
  params: URLSearchParams;
};

export function parseHash(hash: string): Route {
  const raw = hash.replace(/^#/, "");
  const [pathPart = "", queryPart = ""] = raw.split("?");
  const withSlash = pathPart.startsWith("/") ? pathPart : `/${pathPart}`;
  const path = withSlash.replace(/\/+$/, "") || "/";
  return { path, params: new URLSearchParams(queryPart) };
}

export function useRoute(): Route {
  const [route, setRoute] = useState<Route>(() => parseHash(window.location.hash));

  useEffect(() => {
    const onChange = () => setRoute(parseHash(window.location.hash));
    window.addEventListener("hashchange", onChange);
    return () => window.removeEventListener("hashchange", onChange);
  }, []);

  return route;
}

export function buildHref(to: string): string {
  return `#${to.startsWith("/") ? to : `/${to}`}`;
}

/** Navega para uma rota interna. `replace` evita poluir o histórico (usado nos filtros). */
export function navigate(to: string, options: { replace?: boolean } = {}): void {
  const href = buildHref(to);
  if (window.location.hash === href) return;

  if (options.replace) {
    window.history.replaceState(null, "", href);
    window.dispatchEvent(new HashChangeEvent("hashchange"));
  } else {
    window.location.hash = href;
  }
}

/** URL absoluta de uma rota interna — usada no compartilhamento. */
export function shareUrl(to: string): string {
  const { origin, pathname } = window.location;
  return `${origin}${pathname}${buildHref(to)}`;
}

type LinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
  to: string;
  children: ReactNode;
};

/** Link interno. Mantém o comportamento nativo de âncora (clique, teclado, abrir em nova aba). */
export function Link({ to, children, ...rest }: LinkProps) {
  return (
    <a href={buildHref(to)} {...rest}>
      {children}
    </a>
  );
}
