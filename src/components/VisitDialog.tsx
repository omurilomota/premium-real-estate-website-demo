import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import type { Property } from "@/data/properties";
import { Icon } from "@/components/Icons";
import { buttonClass } from "@/components/ui";
import { SITE } from "@/data/site";
import { copyText, maskPhone, onlyDigits } from "@/lib/format";
import { TYPE_LABELS } from "@/lib/properties";
import { cn } from "@/utils/cn";

const PERIODS = [
  { value: "manha", label: "Manhã (8h às 12h)" },
  { value: "tarde", label: "Tarde (12h às 18h)" },
  { value: "qualquer", label: "Qualquer período" },
];

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type FieldValues = {
  nome: string;
  telefone: string;
  email: string;
  periodo: string;
  mensagem: string;
};

type FieldErrors = Partial<Record<"nome" | "telefone" | "email", string>>;

const fieldClass =
  "mt-1.5 w-full border-b border-ink/20 bg-transparent pb-2 text-[15px] text-ink placeholder:text-muted/60 transition-colors duration-200 focus:border-ink focus:outline-none";

const errorClass = "mt-1.5 text-[12px] leading-snug text-[#a3321f]";
const closeButton =
  "inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[2px] border border-ink/15 text-ink transition-colors duration-200 hover:border-ink hover:bg-ink hover:text-paper";

/**
 * Formulário demonstrativo de solicitação de visita.
 * Não há backend: os dados ficam apenas no estado do componente. Ao enviar,
 * a interface deixa isso explícito e oferece o telefone oficial como ação real.
 */
export function VisitDialog({
  property,
  open,
  onClose,
}: {
  property: Property;
  open: boolean;
  onClose: () => void;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = previousOverflow;
    };
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="visit-title"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === dialogRef.current) onClose();
      }}
      className="m-auto max-h-[92svh] w-[calc(100vw-2rem)] max-w-[600px] overflow-y-auto rounded-[3px] border-0 bg-paper p-0 text-ink shadow-2xl backdrop:backdrop-blur-sm"
    >
      {open && <VisitForm property={property} onClose={onClose} />}
    </dialog>
  );
}

function VisitForm({ property, onClose }: { property: Property; onClose: () => void }) {
  const [values, setValues] = useState<FieldValues>({
    nome: "",
    telefone: "",
    email: "",
    periodo: "qualquer",
    mensagem: `Olá! Gostaria de agendar uma visita ao imóvel Ref. ${property.ref} — ${property.title}. (Anúncio demonstrativo)`,
  });
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState<"idle" | "ok" | "error">("idle");
  const successRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (submitted) successRef.current?.focus();
  }, [submitted]);

  const periodLabel = useMemo(
    () => PERIODS.find((period) => period.value === values.periodo)?.label ?? "",
    [values.periodo],
  );

  const summary = useMemo(
    () =>
      [
        "Solicitação de visita — demonstração de site",
        `Imóvel: ${property.ref} — ${property.title}`,
        `Local: ${property.region}, ${property.city}/${property.state}`,
        `Nome: ${values.nome.trim()}`,
        `Telefone: ${values.telefone}`,
        values.email.trim() ? `E-mail: ${values.email.trim()}` : null,
        `Período de preferência: ${periodLabel}`,
        "",
        `Mensagem: ${values.mensagem.trim()}`,
        "",
        "Lembrete: este formulário é ilustrativo e nenhum dado foi enviado à imobiliária.",
      ]
        .filter((line) => line !== null)
        .join("\n"),
    [periodLabel, property, values],
  );

  function update<K extends keyof FieldValues>(key: K, value: FieldValues[K]) {
    setValues((current) => ({ ...current, [key]: value }));
    setCopied("idle");
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors: FieldErrors = {};
    if (values.nome.trim().length < 2) nextErrors.nome = "Informe o seu nome.";
    if (onlyDigits(values.telefone).length < 10) nextErrors.telefone = "Informe um telefone com DDD.";
    if (values.email.trim() && !EMAIL_PATTERN.test(values.email.trim())) {
      nextErrors.email = "Confira o e-mail informado.";
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    setSubmitted(true);
  }

  async function handleCopy() {
    const ok = await copyText(summary);
    setCopied(ok ? "ok" : "error");
  }

  const hasErrors = Object.keys(errors).length > 0;

  return (
    <div className="animate-fade p-6 sm:p-8">
      <div className="flex items-start justify-between gap-5">
        <h2
          id="visit-title"
          className="font-display text-[clamp(1.9rem,6vw,2.3rem)] leading-[1.05] tracking-[-0.01em]"
        >
          {submitted ? "Solicitação registrada" : "Agendar visita"}
        </h2>
        <button type="button" onClick={onClose} aria-label="Fechar" className={closeButton}>
          <Icon.Close className="h-[18px] w-[18px]" />
        </button>
      </div>

      <p className="mt-2.5 text-[12.5px] leading-relaxed text-muted">
        {property.ref} · {TYPE_LABELS[property.type]} em {property.city}/{property.state} —{" "}
        {property.title}
      </p>

      {submitted ? (
        <div className="mt-6">
          <span className="inline-flex h-11 w-11 items-center justify-center rounded-[2px] border border-ink/15 text-sun-deep">
            <Icon.Check className="h-5 w-5" />
          </span>
          <p className="mt-4 text-[13.5px] leading-relaxed text-ink/75">
            Esta é uma demonstração:{" "}
            <strong className="font-medium text-ink">nenhum dado foi enviado</strong> à {SITE.name}{" "}
            e nenhuma visita foi agendada. Para agendar de verdade, fale com a equipe pelo telefone{" "}
            <a
              href={SITE.phone.href}
              className="font-medium text-ink underline decoration-ink/30 underline-offset-4 transition-colors duration-200 hover:text-sun-deep"
            >
              {SITE.phone.display}
            </a>
            .
          </p>

          <h3
            ref={successRef}
            tabIndex={-1}
            className="mt-6 text-[12px] text-muted focus:outline-none"
          >
            Resumo do que seria enviado
          </h3>
          <pre className="mt-2.5 max-h-[220px] overflow-y-auto whitespace-pre-wrap border border-line bg-sand/60 p-4 font-sans text-[12.5px] leading-relaxed text-ink/75">
            {summary}
          </pre>

          <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
            <a href={SITE.phone.href} className={buttonClass("ink", "md", "flex-1")}>
              <Icon.Phone className="h-[17px] w-[17px]" />
              Ligar agora
            </a>
            <button
              type="button"
              onClick={handleCopy}
              className={buttonClass("outline", "md", "flex-1")}
            >
              {copied === "ok" ? (
                <Icon.Check className="h-[17px] w-[17px]" />
              ) : (
                <Icon.Copy className="h-[17px] w-[17px]" />
              )}
              {copied === "ok" ? "Resumo copiado" : "Copiar resumo"}
            </button>
          </div>
          <p aria-live="polite" className="mt-2.5 min-h-[18px] text-[12px] text-muted">
            {copied === "ok" &&
              "O resumo está na área de transferência. Você pode colá-lo no WhatsApp ou por mensagem."}
            {copied === "error" &&
              "Não foi possível copiar automaticamente. Selecione o resumo acima e copie manualmente."}
          </p>

          <button
            type="button"
            onClick={onClose}
            className="mt-3 w-full py-2 text-center text-[13px] text-muted underline decoration-ink/20 underline-offset-4 transition-colors duration-200 hover:text-ink"
          >
            Voltar ao imóvel
          </button>
        </div>
      ) : (
        <form noValidate onSubmit={handleSubmit} className="mt-6">
          {hasErrors && (
            <p
              role="alert"
              className="mb-5 border-l-2 border-[#a3321f] pl-3 text-[12.5px] text-[#a3321f]"
            >
              Revise os campos destacados para continuar.
            </p>
          )}

          <div className="grid gap-5 sm:grid-cols-2">
            <label className="block sm:col-span-2">
              <span className="field-label">Nome</span>
              <input
                type="text"
                name="nome"
                autoComplete="name"
                placeholder="Como podemos te chamar?"
                value={values.nome}
                onChange={(event) => update("nome", event.target.value)}
                aria-invalid={errors.nome ? true : undefined}
                aria-describedby={errors.nome ? "visit-nome-error" : undefined}
                className={cn(fieldClass, errors.nome && "border-[#a3321f]")}
              />
              {errors.nome && (
                <p id="visit-nome-error" className={errorClass}>
                  {errors.nome}
                </p>
              )}
            </label>

            <label className="block">
              <span className="field-label">Telefone</span>
              <input
                type="tel"
                name="telefone"
                inputMode="tel"
                autoComplete="tel"
                placeholder="(18) 90000-0000"
                value={values.telefone}
                onChange={(event) => update("telefone", maskPhone(event.target.value))}
                aria-invalid={errors.telefone ? true : undefined}
                aria-describedby={errors.telefone ? "visit-telefone-error" : undefined}
                className={cn(fieldClass, errors.telefone && "border-[#a3321f]")}
              />
              {errors.telefone && (
                <p id="visit-telefone-error" className={errorClass}>
                  {errors.telefone}
                </p>
              )}
            </label>

            <label className="block">
              <span className="field-label">E-mail (opcional)</span>
              <input
                type="email"
                name="email"
                inputMode="email"
                autoComplete="email"
                placeholder="voce@email.com"
                value={values.email}
                onChange={(event) => update("email", event.target.value)}
                aria-invalid={errors.email ? true : undefined}
                aria-describedby={errors.email ? "visit-email-error" : undefined}
                className={cn(fieldClass, errors.email && "border-[#a3321f]")}
              />
              {errors.email && (
                <p id="visit-email-error" className={errorClass}>
                  {errors.email}
                </p>
              )}
            </label>

            <label className="block sm:col-span-2">
              <span className="field-label">Período de preferência</span>
              <span className="relative flex items-center">
                <select
                  name="periodo"
                  value={values.periodo}
                  onChange={(event) => update("periodo", event.target.value)}
                  className={cn(fieldClass, "cursor-pointer pr-8")}
                >
                  {PERIODS.map((period) => (
                    <option key={period.value} value={period.value}>
                      {period.label}
                    </option>
                  ))}
                </select>
                <Icon.ChevronDown className="pointer-events-none absolute bottom-2.5 right-0 h-4 w-4 text-muted" />
              </span>
            </label>

            <label className="block sm:col-span-2">
              <span className="field-label">Mensagem</span>
              <textarea
                name="mensagem"
                rows={4}
                value={values.mensagem}
                onChange={(event) => update("mensagem", event.target.value)}
                className={cn(fieldClass, "resize-y leading-relaxed")}
              />
            </label>
          </div>

          <button type="submit" className={buttonClass("ink", "lg", "mt-7 w-full")}>
            <Icon.Calendar className="h-[18px] w-[18px]" />
            Enviar solicitação
          </button>

          <p className="mt-4 border-l-2 border-sun pl-3 text-[12px] leading-relaxed text-muted">
            Formulário demonstrativo: os dados ficam apenas neste navegador e não são armazenados
            nem enviados. Nenhuma visita é agendada por aqui.
          </p>
        </form>
      )}
    </div>
  );
}
