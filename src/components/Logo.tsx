import { cn } from "@/utils/cn";

/**
 * Símbolo da marca em releitura vetorial: lua crescente com raios de sol.
 * Mantém o motivo do logotipo atual (lua branca + raios âmbar), redesenhado
 * para funcionar em tamanhos pequenos e sobre fundos claros e escuros.
 * O arquivo oficial da marca deve substituir este componente na versão final.
 */
const CENTER = { x: 23, y: 24 };
const INNER_RADIUS = 21.5;
const OUTER_RADII = [24.6, 25.8, 26.8, 28.2, 26.8, 25.8, 24.6];
const ANGLES = [-66, -44, -22, 0, 22, 44, 66];

const RAYS = ANGLES.map((angle, index) => {
  const radians = (angle * Math.PI) / 180;
  const cos = Math.cos(radians);
  const sin = Math.sin(radians);
  const outer = OUTER_RADII[index];
  return {
    x1: (CENTER.x + INNER_RADIUS * cos).toFixed(2),
    y1: (CENTER.y + INNER_RADIUS * sin).toFixed(2),
    x2: (CENTER.x + outer * cos).toFixed(2),
    y2: (CENTER.y + outer * sin).toFixed(2),
  };
});

type LogoMarkProps = {
  className?: string;
  /** Cor dos raios (o crescente usa `currentColor`). */
  rayClassName?: string;
  /** Quando informado, o símbolo passa a ter nome acessível próprio. */
  title?: string;
};

export function LogoMark({ className, rayClassName, title }: LogoMarkProps) {
  return (
    <svg
      viewBox="0 0 53 48"
      className={cn("h-9 w-auto shrink-0", className)}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      focusable="false"
    >
      <path
        d="M16.06 9.58A16 16 0 1 1 16.06 38.42A14.5 14.5 0 0 0 16.06 9.58Z"
        fill="currentColor"
      />
      <g
        className={cn("text-sun", rayClassName)}
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        fill="none"
      >
        {RAYS.map((ray, index) => (
          <path key={index} d={`M${ray.x1} ${ray.y1}L${ray.x2} ${ray.y2}`} />
        ))}
      </g>
    </svg>
  );
}

type LogoProps = {
  tone?: "dark" | "light";
  className?: string;
  markClassName?: string;
  wordmarkClassName?: string;
};

export function Logo({ tone = "dark", className, markClassName, wordmarkClassName }: LogoProps) {
  return (
    <span className={cn("flex items-center gap-3", tone === "light" ? "text-paper" : "text-ink", className)}>
      <LogoMark
        className={cn("h-9 w-auto md:h-10", markClassName)}
        rayClassName={tone === "light" ? "text-sun" : "text-sun-deep"}
      />
      <span className={cn("flex flex-col", wordmarkClassName)}>
        <span
          className={cn(
            "text-[9px] font-medium uppercase leading-none tracking-[0.3em]",
            tone === "light" ? "text-paper/65" : "text-muted",
          )}
        >
          Imobiliária
        </span>
        <span className="mt-1.5 font-display text-[24px] leading-none tracking-[0.01em] md:text-[27px]">
          Lua Sol
        </span>
      </span>
    </span>
  );
}
