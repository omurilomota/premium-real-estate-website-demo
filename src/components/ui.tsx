import type { ReactNode } from "react";
import { cn } from "@/utils/cn";

export function Container({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-12", className)}>
      {children}
    </div>
  );
}

export type ButtonVariant = "ink" | "sun" | "outline" | "onDark" | "onDarkOutline";

/**
 * Classes de botão compartilhadas por links e botões.
 * Cantos de 2px, texto em caixa normal e sem gradientes: a hierarquia vem do
 * preenchimento (tinta) e do contraste, não de ornamento.
 */
export function buttonClass(
  variant: ButtonVariant = "ink",
  size: "sm" | "md" | "lg" = "md",
  className?: string,
): string {
  return cn(
    "inline-flex items-center justify-center gap-2 rounded-[2px] font-medium transition-colors duration-200 ease-soft disabled:pointer-events-none disabled:opacity-50",
    size === "sm" && "h-10 px-4 text-[13px]",
    size === "md" && "h-11 px-5 text-[13.5px]",
    size === "lg" && "h-12 px-6 text-[14px]",
    variant === "ink" && "bg-ink text-paper hover:bg-graphite",
    variant === "sun" && "bg-sun text-ink hover:bg-[#e8ab4c]",
    variant === "outline" && "border border-ink/25 text-ink hover:border-ink hover:bg-ink hover:text-paper",
    variant === "onDark" && "bg-paper text-ink hover:bg-sand",
    variant === "onDarkOutline" &&
      "border border-paper/35 text-paper hover:border-paper hover:bg-paper hover:text-ink",
    className,
  );
}

/** Link textual com sublinhado discreto, usado para ações secundárias. */
export const textLinkClass =
  "inline-flex items-center gap-2 text-[13px] font-medium text-ink underline decoration-ink/25 underline-offset-4 transition-colors duration-200 hover:decoration-ink";

/** Etiqueta de anúncio demonstrativo (exigida em todos os imóveis fictícios). */
export function DemoTag({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-[2px] bg-paper/95 px-2 py-1 text-[10px] font-medium uppercase tracking-[0.12em] text-ink/75",
        className,
      )}
    >
      Demonstrativo
    </span>
  );
}
