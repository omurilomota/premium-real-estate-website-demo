import type { Purpose } from "@/data/properties";

const brl = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
});

const integer = new Intl.NumberFormat("pt-BR");

/** "R$ 1.850.000" */
export function formatPrice(value: number): string {
  return brl.format(value);
}

/** Sufixo de período exibido junto ao preço de locação. */
export function priceSuffix(purpose: Purpose): string {
  return purpose === "aluguel" ? "/mês" : "";
}

/** "320 m²" */
export function formatArea(value: number): string {
  return `${integer.format(value)} m²`;
}

/**
 * Fotografias ilustrativas hospedadas no Pexels (CDN com redimensionamento).
 * O parâmetro `fm=webp` entrega WebP (cerca de 20% mais leve que JPEG) e o
 * `w` gera as larguras usadas no srcset.
 *
 * Para usar fotos oficiais, troque `Photo.id` por uma URL própria em
 * `src/data/properties.ts` e ajuste esta função.
 */
export function photoUrl(id: number, width: number): string {
  return `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&fm=webp&w=${width}`;
}

export function photoSrcSet(id: number, widths: number[]): string {
  return widths.map((width) => `${photoUrl(id, width)} ${width}w`).join(", ");
}

/** "(18) 3841-1132" conforme o usuário digita. */
export function maskPhone(value: string): string {
  const digits = value.replace(/\D/g, "").slice(0, 11);
  if (digits.length === 0) return "";
  if (digits.length <= 2) return `(${digits}`;
  if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  if (digits.length <= 10) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  }
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}

export function onlyDigits(value: string): string {
  return value.replace(/\D/g, "");
}

export async function copyText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // segue para o fallback abaixo
  }
  try {
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.top = "0";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand("copy");
    area.remove();
    return ok;
  } catch {
    return false;
  }
}
