import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { Icon } from "@/components/Icons";
import { PropertyCard } from "@/components/PropertyCard";
import { Container, buttonClass } from "@/components/ui";
import { PROPERTIES, type PropertyType } from "@/data/properties";
import { SITE } from "@/data/site";
import {
  BEDROOM_OPTIONS,
  CITIES,
  DEFAULT_FILTERS,
  PRICE_BANDS,
  SORT_OPTIONS,
  TYPE_LABELS,
  TYPE_ORDER,
  activeFilterCount,
  filterProperties,
  filtersToQuery,
  parseFilters,
  type Filters,
  type SortKey,
} from "@/lib/properties";
import { Link, navigate } from "@/lib/router";
import { useSeo } from "@/lib/seo";
import { useModal } from "@/lib/useModal";
import { cn } from "@/utils/cn";

const CARD_SIZES = "(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 100vw";
const SELECT_CLASS =
  "w-full cursor-pointer appearance-none border-b border-ink/20 bg-transparent pb-2 pr-7 text-[14.5px] font-medium text-ink transition-colors duration-200 focus:border-ink focus:outline-none disabled:cursor-not-allowed disabled:text-muted/60";

function PurposeSwitch({
  value,
  onChange,
}: {
  value: Filters["finalidade"];
  onChange: (value: Filters["finalidade"]) => void;
}) {
  const options: { value: Filters["finalidade"]; label: string }[] = [
    { value: "todos", label: "Todos" },
    { value: "venda", label: "Comprar" },
    { value: "aluguel", label: "Alugar" },
  ];

  return (
    <div
      role="group"
      aria-label="Finalidade"
      className="inline-flex w-full rounded-[2px] bg-sand p-1 sm:w-auto"
    >
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          aria-pressed={value === option.value}
          onClick={() => onChange(option.value)}
          className={cn(
            "h-9 flex-1 rounded-[2px] px-4 text-[13px] font-medium transition-colors duration-200 sm:flex-none",
            value === option.value ? "bg-ink text-paper" : "text-ink/60 hover:text-ink",
          )}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}

type FieldProps = {
  id: string;
  value: string;
  onChange: (value: string) => void;
};

function FieldShell({
  id,
  label,
  children,
}: {
  id: string;
  label: string;
  children: ReactNode;
}) {
  return (
    <label htmlFor={id} className="block min-w-0">
      <span className="field-label">{label}</span>
      <span className="relative mt-2 flex items-center">
        {children}
        <Icon.ChevronDown className="pointer-events-none absolute bottom-2.5 right-0 h-4 w-4 text-muted" />
      </span>
    </label>
  );
}

function CityField({ id, value, onChange }: FieldProps) {
  return (
    <FieldShell id={id} label="Cidade">
      <select
        id={id}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className={SELECT_CLASS}
      >
        <option value="">Todas as cidades</option>
        {CITIES.map((city) => (
          <option key={city} value={city}>
            {city}
          </option>
        ))}
      </select>
    </FieldShell>
  );
}

function TypeField({ id, value, onChange }: FieldProps) {
  return (
    <FieldShell id={id} label="Tipo de imóvel">
      <select
        id={id}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className={SELECT_CLASS}
      >
        <option value="">Qualquer tipo</option>
        {TYPE_ORDER.map((type) => (
          <option key={type} value={type}>
            {TYPE_LABELS[type]}
          </option>
        ))}
      </select>
    </FieldShell>
  );
}

function PriceField({
  id,
  value,
  onChange,
  purpose,
}: FieldProps & { purpose: Filters["finalidade"] }) {
  const disabled = purpose === "todos";
  return (
    <FieldShell id={id} label="Faixa de preço">
      <select
        id={id}
        value={value}
        disabled={disabled}
        onChange={(event) => onChange(event.target.value)}
        className={SELECT_CLASS}
      >
        {purpose === "todos" ? (
          <option value="">Escolha comprar ou alugar</option>
        ) : (
          PRICE_BANDS[purpose].map((band) => (
            <option key={band.id} value={band.id}>
              {band.label}
            </option>
          ))
        )}
      </select>
    </FieldShell>
  );
}

function BedroomsField({ id, value, onChange }: FieldProps) {
  return (
    <FieldShell id={id} label="Quartos">
      <select
        id={id}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className={SELECT_CLASS}
      >
        {BEDROOM_OPTIONS.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </FieldShell>
  );
}

function CatalogSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3"
    >
      {Array.from({ length: 6 }).map((_, index) => (
        <div key={index} className="animate-pulse">
          <div className="aspect-[4/3] w-full bg-sand" />
          <div className="mt-4 h-3 w-1/3 bg-sand" />
          <div className="mt-3 h-5 w-4/5 bg-sand" />
          <div className="mt-3 h-3 w-1/2 bg-sand" />
          <div className="mt-6 h-8 w-32 bg-sand" />
        </div>
      ))}
    </div>
  );
}

function EmptyState({ onClear }: { onClear: () => void }) {
  return (
    <div className="border-t border-line py-14 md:py-20">
      <h2 className="font-display text-[clamp(1.8rem,3.4vw,2.4rem)] leading-[1.05] tracking-[-0.01em] text-ink">
        Nenhum imóvel encontrado
      </h2>
      <p className="mt-4 max-w-[54ch] text-[14.5px] leading-relaxed text-muted">
        Tente ampliar a faixa de preço, escolher outra cidade ou remover um dos filtros. Você
        também pode ligar para a equipe e contar o que procura.
      </p>
      <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3">
        <button type="button" onClick={onClear} className={buttonClass("ink", "md")}>
          Limpar filtros
        </button>
        <a href={SITE.phone.href} className="inline-flex items-center gap-2 text-[13px] font-medium text-ink underline decoration-ink/25 underline-offset-4 transition-colors duration-200 hover:decoration-ink">
          <Icon.Phone className="h-4 w-4" />
          {SITE.phone.display}
        </a>
      </div>
    </div>
  );
}

type FiltersSheetProps = {
  filters: Filters;
  activeCount: number;
  resultCount: number;
  onPatch: (partial: Partial<Filters>) => void;
  onClear: () => void;
  onClose: () => void;
};

function FiltersSheet({
  filters,
  activeCount,
  resultCount,
  onPatch,
  onClear,
  onClose,
}: FiltersSheetProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  useModal({ onClose, containerRef: panelRef, initialFocusRef: closeRef });

  return (
    <div
      className="fixed inset-0 z-[70] lg:hidden"
      role="dialog"
      aria-modal="true"
      aria-labelledby="filters-title"
    >
      <button
        type="button"
        tabIndex={-1}
        aria-label="Fechar filtros"
        onClick={onClose}
        className="absolute inset-0 h-full w-full cursor-default bg-ink/60"
      />
      <div
        ref={panelRef}
        className="animate-fade absolute inset-x-0 bottom-0 max-h-[88svh] overflow-y-auto rounded-t-[6px] bg-paper px-5 pt-5 sm:px-8"
      >
        <div className="flex items-center justify-between gap-4">
          <h2 id="filters-title" className="font-display text-[1.9rem] leading-none text-ink">
            Filtros
          </h2>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Fechar filtros"
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[2px] border border-ink/15 text-ink transition-colors duration-200 hover:border-ink hover:bg-ink hover:text-paper"
          >
            <Icon.Close />
          </button>
        </div>

        <div className="mt-6 space-y-5">
          <div>
            <span className="field-label">Finalidade</span>
            <div className="mt-2">
              <PurposeSwitch
                value={filters.finalidade}
                onChange={(value) => onPatch({ finalidade: value })}
              />
            </div>
          </div>
          <CityField
            id="sheet-cidade"
            value={filters.cidade}
            onChange={(value) => onPatch({ cidade: value })}
          />
          <TypeField
            id="sheet-tipo"
            value={filters.tipo}
            onChange={(value) => onPatch({ tipo: value })}
          />
          <PriceField
            id="sheet-preco"
            value={filters.preco}
            purpose={filters.finalidade}
            onChange={(value) => onPatch({ preco: value })}
          />
          <BedroomsField
            id="sheet-quartos"
            value={filters.quartos}
            onChange={(value) => onPatch({ quartos: value })}
          />
        </div>

        <div
          className="sticky bottom-0 -mx-5 mt-7 flex items-center gap-3 border-t border-line bg-paper px-5 pt-4 sm:-mx-8 sm:px-8"
          style={{ paddingBottom: "max(1rem, env(safe-area-inset-bottom))" }}
        >
          <button
            type="button"
            onClick={onClear}
            disabled={activeCount === 0}
            className="h-12 shrink-0 px-1 text-[13px] text-muted underline decoration-ink/20 underline-offset-4 transition-colors duration-200 hover:text-ink disabled:opacity-40"
          >
            Limpar
          </button>
          <button
            type="button"
            onClick={onClose}
            className={buttonClass("ink", "lg", "flex-1 rounded-none")}
          >
            Ver {resultCount} {resultCount === 1 ? "imóvel" : "imóveis"}
          </button>
        </div>
      </div>
    </div>
  );
}

/**
 * Catálogo de imóveis. Os filtros vivem na URL (hash), então cada busca é
 * compartilhável e o botão "voltar" do navegador funciona como esperado.
 */
export function Catalog({ params }: { params: URLSearchParams }) {
  const filters = useMemo(() => parseFilters(params), [params]);
  const results = useMemo(() => filterProperties(filters), [filters]);
  const activeCount = activeFilterCount(filters);

  const [sheetOpen, setSheetOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const filtersButtonRef = useRef<HTMLButtonElement>(null);

  // Simula o tempo de resposta de uma busca para demonstrar o estado de carregamento.
  const queryKey = filtersToQuery(filters);
  useEffect(() => {
    setLoading(true);
    const timeout = window.setTimeout(() => setLoading(false), 160);
    return () => window.clearTimeout(timeout);
  }, [queryKey]);

  function update(partial: Partial<Filters>) {
    const next: Filters = { ...filters, ...partial };
    if (next.finalidade === "todos") {
      next.preco = "";
    } else if (partial.finalidade) {
      const bands = PRICE_BANDS[next.finalidade];
      if (next.preco && !bands.some((band) => band.id === next.preco)) next.preco = "";
    }
    navigate(`/imoveis${filtersToQuery(next)}`, { replace: true });
  }

  function clearFilters() {
    update({ ...DEFAULT_FILTERS, ordem: filters.ordem });
  }

  const priceBand =
    filters.finalidade !== "todos" && filters.preco
      ? PRICE_BANDS[filters.finalidade].find((band) => band.id === filters.preco)
      : undefined;
  const bedroomsLabel = filters.quartos
    ? BEDROOM_OPTIONS.find((option) => option.value === filters.quartos)?.label
    : undefined;
  const typeLabel = filters.tipo ? TYPE_LABELS[filters.tipo as PropertyType] : "";

  const chips: { key: string; label: string; onRemove: () => void }[] = [];
  if (filters.finalidade !== "todos") {
    chips.push({
      key: "finalidade",
      label: filters.finalidade === "venda" ? "Comprar" : "Alugar",
      onRemove: () => update({ finalidade: "todos" }),
    });
  }
  if (filters.cidade) {
    chips.push({ key: "cidade", label: filters.cidade, onRemove: () => update({ cidade: "" }) });
  }
  if (typeLabel) {
    chips.push({ key: "tipo", label: typeLabel, onRemove: () => update({ tipo: "" }) });
  }
  if (priceBand) {
    chips.push({ key: "preco", label: priceBand.label, onRemove: () => update({ preco: "" }) });
  }
  if (bedroomsLabel) {
    chips.push({
      key: "quartos",
      label: `${bedroomsLabel} quartos`,
      onRemove: () => update({ quartos: "" }),
    });
  }

  useSeo({
    title: `Imóveis à venda e para alugar | ${SITE.name} (demonstração)`,
    description:
      "Catálogo demonstrativo com casas, sobrados, apartamentos, terrenos, chácaras e salas comerciais em Junqueirópolis, Dracena e Tupi Paulista. Filtre por cidade, tipo de imóvel, faixa de preço e quartos.",
  });

  return (
    <div>
      <section className="pt-8 md:pt-12">
        <Container>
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
                Imóveis
              </li>
            </ol>
          </nav>

          <div className="mt-7 grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <h1 className="max-w-[22ch] font-display text-[clamp(2.2rem,4.6vw,3.5rem)] leading-[1] tracking-[-0.015em] text-balance text-ink">
                Imóveis em Junqueirópolis e região
              </h1>
              <p className="mt-4 max-w-[66ch] text-[14.5px] leading-relaxed text-muted">
                Casas, sobrados, apartamentos, terrenos, chácaras e salas comerciais. Todos os
                anúncios desta página são demonstrativos, com fotos ilustrativas.
              </p>
            </div>
            <div className="lg:col-span-4 lg:text-right">
              <p className="font-display text-[clamp(1.6rem,2.4vw,2rem)] leading-none text-ink">
                {results.length} {results.length === 1 ? "imóvel" : "imóveis"}
              </p>
              <p className="mt-1.5 text-[12px] text-muted">
                de {PROPERTIES.length} anúncios demonstrativos
              </p>
            </div>
          </div>

          {/* Filtros (desktop) */}
          <div className="mt-9 hidden grid-cols-12 items-end gap-8 border-t border-line pt-6 lg:grid">
            <div className="col-span-3">
              <span className="field-label">Finalidade</span>
              <div className="mt-2">
                <PurposeSwitch
                  value={filters.finalidade}
                  onChange={(value) => update({ finalidade: value })}
                />
              </div>
            </div>
            <div className="col-span-9 grid grid-cols-4 gap-6">
              <CityField
                id="filter-cidade"
                value={filters.cidade}
                onChange={(value) => update({ cidade: value })}
              />
              <TypeField
                id="filter-tipo"
                value={filters.tipo}
                onChange={(value) => update({ tipo: value })}
              />
              <PriceField
                id="filter-preco"
                value={filters.preco}
                purpose={filters.finalidade}
                onChange={(value) => update({ preco: value })}
              />
              <BedroomsField
                id="filter-quartos"
                value={filters.quartos}
                onChange={(value) => update({ quartos: value })}
              />
            </div>
          </div>
        </Container>
      </section>

      {/* Barra compacta fixa */}
      <div className="sticky top-16 z-30 mt-7 border-y border-line bg-paper lg:top-[72px]">
        <Container>
          <div className="flex items-center justify-between gap-4 py-3">
            <div className="flex min-w-0 items-center gap-3">
              <button
                ref={filtersButtonRef}
                type="button"
                onClick={() => setSheetOpen(true)}
                aria-haspopup="dialog"
                aria-expanded={sheetOpen}
                className="inline-flex h-11 items-center gap-2 rounded-[2px] border border-ink/15 px-4 text-[13px] font-medium text-ink transition-colors duration-200 hover:border-ink lg:hidden"
              >
                <Icon.Sliders className="h-[18px] w-[18px]" />
                Filtros
                {activeCount > 0 && (
                  <span className="text-[12px] font-normal text-muted">({activeCount})</span>
                )}
              </button>
              <p className="hidden text-[13px] text-muted lg:block" aria-live="polite">
                <span className="font-medium text-ink">{results.length}</span>{" "}
                {results.length === 1 ? "imóvel encontrado" : "imóveis encontrados"}
              </p>
            </div>

            <label className="flex items-center gap-2">
              <span className="hidden text-[12.5px] text-muted sm:inline">Ordenar por</span>
              <span className="relative flex items-center">
                <select
                  value={filters.ordem}
                  onChange={(event) => update({ ordem: event.target.value as SortKey })}
                  aria-label="Ordenar por"
                  className="h-11 cursor-pointer appearance-none rounded-[2px] border border-ink/15 bg-paper pl-3 pr-8 text-[13px] font-medium text-ink transition-colors duration-200 hover:border-ink focus:border-ink focus:outline-none"
                >
                  {SORT_OPTIONS.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
                <Icon.ChevronDown className="pointer-events-none absolute right-2.5 h-4 w-4 text-muted" />
              </span>
            </label>
          </div>

          {chips.length > 0 && (
            <ul
              className="no-scrollbar -mx-5 flex items-center gap-2 overflow-x-auto border-t border-line/70 px-5 py-3 sm:mx-0 sm:flex-wrap sm:px-0"
              aria-label="Filtros ativos"
            >
              {chips.map((chip) => (
                <li key={chip.key} className="shrink-0">
                  <button
                    type="button"
                    onClick={chip.onRemove}
                    className="inline-flex items-center gap-2 rounded-[2px] border border-ink/20 bg-paper py-1.5 pl-2.5 pr-2 text-[12.5px] text-ink transition-colors duration-200 hover:border-ink hover:bg-ink hover:text-paper"
                  >
                    {chip.label}
                    <Icon.Close className="h-3.5 w-3.5 opacity-70" />
                    <span className="sr-only">Remover filtro</span>
                  </button>
                </li>
              ))}
              <li className="shrink-0">
                <button
                  type="button"
                  onClick={clearFilters}
                  className="px-1.5 text-[12.5px] text-muted underline decoration-ink/20 underline-offset-4 transition-colors duration-200 hover:text-ink"
                >
                  Limpar filtros
                </button>
              </li>
            </ul>
          )}
        </Container>
      </div>

      {/* Resultados */}
      <section aria-label="Imóveis encontrados" className="pb-24 pt-8 md:pt-10">
        <Container>
          <p className="mb-5 text-[13px] text-muted lg:hidden" aria-live="polite">
            <span className="font-medium text-ink">{results.length}</span>{" "}
            {results.length === 1 ? "imóvel encontrado" : "imóveis encontrados"}
          </p>

          {loading ? (
            <>
              <p role="status" className="sr-only">
                Carregando imóveis…
              </p>
              <CatalogSkeleton />
            </>
          ) : results.length > 0 ? (
            <div className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {results.map((property, index) => (
                <PropertyCard
                  key={property.slug}
                  property={property}
                  sizes={CARD_SIZES}
                  priority={index < 3}
                />
              ))}
            </div>
          ) : (
            <EmptyState onClear={clearFilters} />
          )}
        </Container>
      </section>

      {sheetOpen && (
        <FiltersSheet
          filters={filters}
          activeCount={activeCount}
          resultCount={results.length}
          onPatch={update}
          onClear={clearFilters}
          onClose={() => setSheetOpen(false)}
        />
      )}
    </div>
  );
}
