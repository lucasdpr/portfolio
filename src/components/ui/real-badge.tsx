/** Selo dos projetos feitos para uma demanda real (cliente ou empresa). */
export function RealBadge({ className = "" }: { className?: string }) {
  return (
    <span
      className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[color-mix(in_oklab,var(--ok)_35%,transparent)] bg-[color-mix(in_oklab,var(--ok)_10%,transparent)] px-2 py-0.5 font-mono text-[0.68rem] font-medium uppercase tracking-[0.06em] text-ok ${className}`}
    >
      <span aria-hidden="true" className="size-1.5 rounded-full bg-ok" />
      Projeto real
    </span>
  );
}
