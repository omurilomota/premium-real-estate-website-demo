import { useEffect, useRef, type RefObject } from "react";

const FOCUSABLE =
  'a[href], button:not([disabled]), select:not([disabled]), input:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

type ModalOptions = {
  onClose: () => void;
  /** Elemento que recebe o foco ao abrir. */
  initialFocusRef?: RefObject<HTMLElement | null>;
  /** Limite do foco preso e do clique de fundo. */
  containerRef?: RefObject<HTMLElement | null>;
};

/**
 * Comportamento comum aos painéis sobrepostos (menu móvel, filtros, fotos):
 * trava o scroll do documento, prende o foco no painel, fecha com Esc e
 * devolve o foco ao elemento de origem ao fechar.
 *
 * Use em um componente que só é montado enquanto o painel está aberto.
 */
export function useModal({ onClose, initialFocusRef, containerRef }: ModalOptions): void {
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    const previousFocus = document.activeElement as HTMLElement | null;
    const html = document.documentElement;
    const previousOverflow = html.style.overflow;
    html.style.overflow = "hidden";

    const container = containerRef?.current ?? null;
    const initial =
      initialFocusRef?.current ?? container?.querySelector<HTMLElement>(FOCUSABLE) ?? container;
    initial?.focus({ preventScroll: true });

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        onCloseRef.current();
        return;
      }
      if (event.key !== "Tab" || !container) return;

      const items = Array.from(container.querySelectorAll<HTMLElement>(FOCUSABLE));
      if (items.length === 0) return;

      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement;

      if (!container.contains(active)) {
        event.preventDefault();
        first.focus();
      } else if (event.shiftKey && active === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", onKeyDown);
    return () => {
      html.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
      if (previousFocus && document.contains(previousFocus)) {
        previousFocus.focus({ preventScroll: true });
      }
    };
  }, [containerRef, initialFocusRef]);
}
