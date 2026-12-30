import { useState, type FormEvent } from "react";
import type { Purpose } from "@/data/properties";
import { Icon } from "@/components/Icons";
import { buttonClass } from "@/components/ui";
import {
  CITIES,
  PRICE_BANDS,
  PURPOSE_ACTIONS,
  TYPE_LABELS,
  TYPE_ORDER,
} from "@/lib/properties";
import { navigate } from "@/lib/router";
import { cn } from "@/utils/cn";

const selectClass =
  "w-full cursor-pointer appearance-none bg-transparent pr-6 text-[14.5px] font-medium text-ink";
const cellClass = "block border-b border-line px-4 py-3.5 md:border-b-0 md:border-l lg:px-5";

/** Busca principal da página inicial. Leva ao catálogo com os filtros na URL. */
export function SearchCard({ className }: { className?: string }) {
  const [purpose, setPurpose] = useState<Purpose>("venda");
  const [city, setCity] = useState("");
  const [type, setType] = useState("");
  const [price, setPrice] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const params = new URLSearchParams();
    params.set("finalidade", purpose);
    if (city) params.set("cidade", city);
    if (type) params.set("tipo", type);
    if (price) params.set("preco", price);
    navigate(`/imoveis?${params.toString()}`);
  }

  return (
    <form
      onSubmit={handleSubmit}
      aria-label="Buscar imóveis"
      className={cn(
        "border border-line bg-paper shadow-[0_24px_60px_-42px_rgba(20,24,27,0.55)]",
        className,
      )}
    >
      <div className="grid md:grid-cols-[auto_1fr_1fr_1fr_auto]">
        <div className="border-b border-line px-4 py-3.5 md:border-b-0 lg:pr-6">
          <span className="field-label" id="search-purpose-label">
            Finalidade
          </span>
          <div
            role="group"
            aria-labelledby="search-purpose-label"
            className="mt-2 inline-flex rounded-[2px] bg-sand p-1"
          >
            {(["venda", "aluguel"] as Purpose[]).map((option) => (
              <button
                key={option}
                type="button"
                aria-pressed={purpose === option}
                onClick={() => {
                  setPurpose(option);
                  setPrice("");
                }}
                className={cn(
                  "h-9 rounded-[2px] px-4 text-[13px] font-medium transition-colors duration-200",
                  purpose === option ? "bg-ink text-paper" : "text-ink/60 hover:text-ink",
                )}
              >
                {PURPOSE_ACTIONS[option]}
              </button>
            ))}
          </div>
        </div>

        <label className={cn(cellClass, "cursor-pointer")}>
          <span className="field-label">Cidade</span>
          <span className="relative mt-1.5 flex items-center">
            <select
              value={city}
              onChange={(event) => setCity(event.target.value)}
              className={selectClass}
            >
              <option value="">Todas as cidades</option>
              {CITIES.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
            <Icon.ChevronDown className="pointer-events-none absolute right-0 h-4 w-4 text-muted" />
          </span>
        </label>

        <label className={cn(cellClass, "cursor-pointer")}>
          <span className="field-label">Tipo de imóvel</span>
          <span className="relative mt-1.5 flex items-center">
            <select
              value={type}
              onChange={(event) => setType(event.target.value)}
              className={selectClass}
            >
              <option value="">Qualquer tipo</option>
              {TYPE_ORDER.map((item) => (
                <option key={item} value={item}>
                  {TYPE_LABELS[item]}
                </option>
              ))}
            </select>
            <Icon.ChevronDown className="pointer-events-none absolute right-0 h-4 w-4 text-muted" />
          </span>
        </label>

        <label className={cn(cellClass, "cursor-pointer")}>
          <span className="field-label">Faixa de preço</span>
          <span className="relative mt-1.5 flex items-center">
            <select
              value={price}
              onChange={(event) => setPrice(event.target.value)}
              className={selectClass}
            >
              <option value="">Qualquer valor</option>
              {PRICE_BANDS[purpose].map((band) => (
                <option key={band.id} value={band.id}>
                  {band.label}
                </option>
              ))}
            </select>
            <Icon.ChevronDown className="pointer-events-none absolute right-0 h-4 w-4 text-muted" />
          </span>
        </label>

        <div className="p-3 md:border-l md:border-line">
          <button
            type="submit"
            className={buttonClass("ink", "md", "w-full md:h-full md:w-[168px] md:rounded-none")}
          >
            <Icon.Search className="h-[18px] w-[18px]" />
            Buscar imóveis
          </button>
        </div>
      </div>
    </form>
  );
}
