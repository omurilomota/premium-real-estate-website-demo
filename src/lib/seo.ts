import { useEffect } from "react";

type SeoOptions = {
  title: string;
  description: string;
  image?: string;
  /** Dados estruturados da rota. Substitui o bloco anterior. */
  jsonLd?: Record<string, unknown> | null;
};

function ensureMeta(attribute: "name" | "property", key: string): HTMLMetaElement {
  let element = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`);
  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  return element;
}

/**
 * Atualiza título, descrição e metadados sociais a cada rota.
 * Observação: o preview de links no WhatsApp é gerado pelo servidor/crawler e
 * depende do HTML estático — ver "Limitações" na entrega.
 */
export function useSeo({ title, description, image, jsonLd }: SeoOptions): void {
  const json = jsonLd ? JSON.stringify(jsonLd) : "";

  useEffect(() => {
    document.title = title;

    ensureMeta("name", "description").content = description;
    ensureMeta("property", "og:title").content = title;
    ensureMeta("property", "og:description").content = description;
    ensureMeta("property", "og:url").content = window.location.href;
    ensureMeta("property", "og:type").content = "website";
    ensureMeta("name", "twitter:card").content = "summary_large_image";
    ensureMeta("name", "twitter:title").content = title;
    ensureMeta("name", "twitter:description").content = description;

    if (image) {
      ensureMeta("property", "og:image").content = image;
      ensureMeta("name", "twitter:image").content = image;
    }

    let script = document.getElementById("route-jsonld") as HTMLScriptElement | null;
    if (json) {
      if (!script) {
        script = document.createElement("script");
        script.type = "application/ld+json";
        script.id = "route-jsonld";
        document.head.appendChild(script);
      }
      script.textContent = json;
    } else if (script) {
      script.remove();
    }
  }, [title, description, image, json]);

  useEffect(
    () => () => {
      document.getElementById("route-jsonld")?.remove();
    },
    [],
  );
}
