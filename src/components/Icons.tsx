import type { ReactNode, SVGProps } from "react";
import { cn } from "@/utils/cn";

type IconProps = SVGProps<SVGSVGElement> & { children?: ReactNode };

function Base({ className, children, ...rest }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={cn("h-5 w-5 shrink-0", className)}
      {...rest}
    >
      {children}
    </svg>
  );
}

/** Conjunto de ícones vetoriais próprios (traço de 1,6 px, sem dependências). */
export const Icon = {
  Search: (props: IconProps) => (
    <Base {...props}>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.9-3.9" />
    </Base>
  ),
  Expand: (props: IconProps) => (
    <Base {...props}>
      <path d="M9 4H4v5" />
      <path d="M15 4h5v5" />
      <path d="M20 15v5h-5" />
      <path d="M4 15v5h5" />
    </Base>
  ),
  ArrowRight: (props: IconProps) => (
    <Base {...props}>
      <path d="M4 12h15" />
      <path d="m13 6 6 6-6 6" />
    </Base>
  ),
  ArrowUpRight: (props: IconProps) => (
    <Base {...props}>
      <path d="M7 17 17 7" />
      <path d="M8.5 7H17v8.5" />
    </Base>
  ),
  ArrowDown: (props: IconProps) => (
    <Base {...props}>
      <path d="M12 4v15" />
      <path d="m6 13 6 6 6-6" />
    </Base>
  ),
  ChevronDown: (props: IconProps) => (
    <Base {...props}>
      <path d="m6 9 6 6 6-6" />
    </Base>
  ),
  ChevronLeft: (props: IconProps) => (
    <Base {...props}>
      <path d="m14 6-6 6 6 6" />
    </Base>
  ),
  ChevronRight: (props: IconProps) => (
    <Base {...props}>
      <path d="m10 6 6 6-6 6" />
    </Base>
  ),
  Close: (props: IconProps) => (
    <Base {...props}>
      <path d="M6 6l12 12M18 6 6 18" />
    </Base>
  ),
  Menu: (props: IconProps) => (
    <Base {...props}>
      <path d="M3.5 8h17M3.5 16h17" />
    </Base>
  ),
  Phone: (props: IconProps) => (
    <Base {...props}>
      <path d="M6.6 3.5h2.9l1.5 3.9-2 1.5a11.3 11.3 0 0 0 6.1 6.1l1.5-2 3.9 1.5v2.9a2 2 0 0 1-2.2 2A16.6 16.6 0 0 1 4.6 5.7a2 2 0 0 1 2-2.2Z" />
    </Base>
  ),
  Pin: (props: IconProps) => (
    <Base {...props}>
      <path d="M12 21s6.8-5.5 6.8-10.9A6.8 6.8 0 0 0 5.2 10.1C5.2 15.5 12 21 12 21Z" />
      <circle cx="12" cy="10" r="2.4" />
    </Base>
  ),
  Bed: (props: IconProps) => (
    <Base {...props}>
      <path d="M3 19v-8.5" />
      <path d="M3 13.5h18V19" />
      <path d="M21 13.5v-1.6A3.4 3.4 0 0 0 17.6 8.5H12v5" />
      <path d="M6.5 11.5h2" />
    </Base>
  ),
  Bath: (props: IconProps) => (
    <Base {...props}>
      <path d="M4 12.5h16v1.5a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4v-1.5Z" />
      <path d="M6 12.5V7a2.2 2.2 0 0 1 4.3-.7" />
      <path d="M7.5 18.5 6.5 21" />
      <path d="M16.5 18.5l1 2.5" />
    </Base>
  ),
  Car: (props: IconProps) => (
    <Base {...props}>
      <path d="M19 17h2v-4l-1.5-4.5A2 2 0 0 0 17.6 7H6.4a2 2 0 0 0-1.9 1.5L3 13v4h2" />
      <circle cx="7.5" cy="17" r="2" />
      <circle cx="16.5" cy="17" r="2" />
      <path d="M9.5 17h5" />
      <path d="M5 13h14" />
    </Base>
  ),
  Area: (props: IconProps) => (
    <Base {...props}>
      <path d="M4 9V4h5" />
      <path d="M20 15v5h-5" />
      <path d="m4 4 5 5" />
      <path d="m20 20-5-5" />
    </Base>
  ),
  Copy: (props: IconProps) => (
    <Base {...props}>
      <rect x="9" y="9" width="11" height="11" rx="2" />
      <path d="M5 15V6a2 2 0 0 1 2-2h9" />
    </Base>
  ),
  Check: (props: IconProps) => (
    <Base {...props}>
      <path d="m5 12.5 4.6 4.6L19 7" />
    </Base>
  ),
  Sliders: (props: IconProps) => (
    <Base {...props}>
      <path d="M4 7h9" />
      <path d="M17 7h3" />
      <circle cx="15" cy="7" r="2" />
      <path d="M4 17h3" />
      <path d="M11 17h9" />
      <circle cx="9" cy="17" r="2" />
    </Base>
  ),
  Calendar: (props: IconProps) => (
    <Base {...props}>
      <rect x="4" y="5" width="16" height="15" rx="2" />
      <path d="M8 3.5v3M16 3.5v3" />
      <path d="M4 10h16" />
    </Base>
  ),
  Message: (props: IconProps) => (
    <Base {...props}>
      <path d="M20 11.6a7.7 7.7 0 0 1-11.3 6.9L4.5 20l1.4-4A7.7 7.7 0 1 1 20 11.6Z" />
    </Base>
  ),
};
