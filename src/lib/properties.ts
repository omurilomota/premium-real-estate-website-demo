import {
  PROPERTIES,
  type Photo,
  type Property,
  type PropertyType,
  type Purpose,
} from "@/data/properties";

export const PURPOSE_LABELS: Record<Purpose, string> = {
  venda: "Venda",
  aluguel: "Aluguel",
};

/** Rótulo usado nos filtros, na perspectiva de quem busca. */
export const PURPOSE_ACTIONS: Record<Purpose, string> = {
  venda: "Comprar",
  aluguel: "Alugar",
};

export const TYPE_LABELS: Record<PropertyType, string> = {
  casa: "Casa",
  sobrado: "Sobrado",
  apartamento: "Apartamento",
  terreno: "Terreno",
  chacara: "Chácara",
  "sala-comercial": "Sala comercial",
};

export const TYPE_ORDER: PropertyType[] = [
  "casa",
  "sobrado",
  "apartamento",
  "terreno",
  "chacara",
  "sala-comercial",
];

export type PriceBand = { id: string; label: string; min: number; max: number | null };

export const PRICE_BANDS: Record<Purpose, PriceBand[]> = {
  venda: [
    { id: "ate-400", label: "Até R$ 400 mil", min: 0, max: 400_000 },
    { id: "400-700", label: "R$ 400 mil – R$ 700 mil", min: 400_001, max: 700_000 },
    { id: "700-1000", label: "R$ 700 mil – R$ 1 mi", min: 700_001, max: 1_000_000 },
    { id: "acima-1000", label: "Acima de R$ 1 mi", min: 1_000_001, max: null },
  ],
  aluguel: [
    { id: "ate-1800", label: "Até R$ 1.800 / mês", min: 0, max: 1_800 },
    { id: "1800-2800", label: "R$ 1.800 – R$ 2.800 / mês", min: 1_800, max: 2_800 },
    { id: "acima-2800", label: "Acima de R$ 2.800 / mês", min: 2_801, max: null },
  ],
};

export const BEDROOM_OPTIONS = [
  { value: "", label: "Qualquer" },
  { value: "1", label: "1 ou mais" },
  { value: "2", label: "2 ou mais" },
  { value: "3", label: "3 ou mais" },
  { value: "4", label: "4 ou mais" },
];

export type SortKey = "relevancia" | "preco-asc" | "preco-desc" | "area-desc";

export const SORT_OPTIONS: { value: SortKey; label: string }[] = [
  { value: "relevancia", label: "Relevância" },
  { value: "preco-asc", label: "Menor preço" },
  { value: "preco-desc", label: "Maior preço" },
  { value: "area-desc", label: "Maior área" },
];

export const CITIES: string[] = Array.from(new Set(PROPERTIES.map((p) => p.city))).sort(
  (a, b) => a.localeCompare(b, "pt-BR"),
);

export type Filters = {
  finalidade: "todos" | Purpose;
  cidade: string;
  tipo: string;
  preco: string;
  quartos: string;
  ordem: SortKey;
};

export const DEFAULT_FILTERS: Filters = {
  finalidade: "todos",
  cidade: "",
  tipo: "",
  preco: "",
  quartos: "",
  ordem: "relevancia",
};

/** Lê os filtros da URL, descartando qualquer valor inválido. */
export function parseFilters(params: URLSearchParams): Filters {
  const finalidadeParam = params.get("finalidade");
  const finalidade: Filters["finalidade"] =
    finalidadeParam === "venda" || finalidadeParam === "aluguel" ? finalidadeParam : "todos";

  const cidadeParam = params.get("cidade") ?? "";
  const tipoParam = params.get("tipo") ?? "";
  const quartosParam = params.get("quartos") ?? "";
  const ordemParam = params.get("ordem") ?? "";
  const precoParam = params.get("preco") ?? "";

  const preco =
    finalidade !== "todos" && PRICE_BANDS[finalidade].some((band) => band.id === precoParam)
      ? precoParam
      : "";

  return {
    finalidade,
    cidade: CITIES.includes(cidadeParam) ? cidadeParam : "",
    tipo: TYPE_ORDER.includes(tipoParam as PropertyType) ? tipoParam : "",
    preco,
    quartos: ["1", "2", "3", "4"].includes(quartosParam) ? quartosParam : "",
    ordem: SORT_OPTIONS.some((option) => option.value === ordemParam)
      ? (ordemParam as SortKey)
      : "relevancia",
  };
}

/** Serializa os filtros para a query string (omite valores padrão). */
export function filtersToQuery(filters: Filters): string {
  const params = new URLSearchParams();
  if (filters.finalidade !== "todos") params.set("finalidade", filters.finalidade);
  if (filters.cidade) params.set("cidade", filters.cidade);
  if (filters.tipo) params.set("tipo", filters.tipo);
  if (filters.preco) params.set("preco", filters.preco);
  if (filters.quartos) params.set("quartos", filters.quartos);
  if (filters.ordem !== "relevancia") params.set("ordem", filters.ordem);

  const query = params.toString();
  return query ? `?${query}` : "";
}

export function filterProperties(filters: Filters): Property[] {
  const band =
    filters.finalidade !== "todos" && filters.preco
      ? PRICE_BANDS[filters.finalidade].find((item) => item.id === filters.preco)
      : undefined;

  const bedrooms = filters.quartos ? Number(filters.quartos) : 0;

  const result = PROPERTIES.filter((property) => {
    if (filters.finalidade !== "todos" && property.purpose !== filters.finalidade) return false;
    if (filters.cidade && property.city !== filters.cidade) return false;
    if (filters.tipo && property.type !== filters.tipo) return false;
    if (bedrooms && property.bedrooms < bedrooms) return false;
    if (band) {
      if (property.price < band.min) return false;
      if (band.max !== null && property.price > band.max) return false;
    }
    return true;
  });

  return result.sort((a, b) => {
    switch (filters.ordem) {
      case "preco-asc":
        return a.price - b.price || a.order - b.order;
      case "preco-desc":
        return b.price - a.price || a.order - b.order;
      case "area-desc":
        return b.area - a.area || a.order - b.order;
      default:
        return a.order - b.order;
    }
  });
}

/** Quantidade de filtros ativos (sem contar a ordenação). */
export function activeFilterCount(filters: Filters): number {
  return [
    filters.finalidade !== "todos",
    Boolean(filters.cidade),
    Boolean(filters.tipo),
    Boolean(filters.preco),
    Boolean(filters.quartos),
  ].filter(Boolean).length;
}

export function featuredProperties(): Property[] {
  return PROPERTIES.filter((property) => property.featured).sort((a, b) => a.order - b.order);
}

export function getProperty(slug: string): Property | undefined {
  return PROPERTIES.find((property) => property.slug === slug);
}

/** Imóveis relacionados: mesma finalidade, cidade e tipo, nesta ordem de prioridade. */
export function relatedProperties(property: Property, count = 3): Property[] {
  return PROPERTIES.filter((item) => item.slug !== property.slug)
    .map((item) => ({
      item,
      score:
        (item.purpose === property.purpose ? 2 : 0) +
        (item.city === property.city ? 1 : 0) +
        (item.type === property.type ? 1 : 0),
    }))
    .sort((a, b) => b.score - a.score || a.item.order - b.item.order)
    .slice(0, count)
    .map((entry) => entry.item);
}

/** Texto da característica de área, conforme o tipo do imóvel. */
export function areaLabel(property: Property): string {
  return property.type === "terreno" ? "Área do terreno" : "Área construída";
}

export function purposeCount(purpose: Purpose): number {
  return PROPERTIES.filter((property) => property.purpose === purpose).length;
}

export type RoomGroup = { room: string; indexes: number[] };

/**
 * Agrupa as fotos por ambiente, preservando a ordem original.
 * É a base da exploração por ambientes (fachada, sala, cozinha, suíte…).
 */
export function groupPhotosByRoom(photos: Photo[]): RoomGroup[] {
  const groups: RoomGroup[] = [];
  photos.forEach((photo, index) => {
    const existing = groups.find((group) => group.room === photo.room);
    if (existing) existing.indexes.push(index);
    else groups.push({ room: photo.room, indexes: [index] });
  });
  return groups;
}
