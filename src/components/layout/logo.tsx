/** Monograma "L" com o ponto de destaque (o mesmo do ícone da aba). */
export function LogoMark({ size = 26, className = "" }: { size?: number; className?: string }) {
  return (
    <svg viewBox="0 0 32 32" width={size} height={size} aria-hidden="true" className={`shrink-0 ${className}`}>
      <rect width="32" height="32" rx="8" className="fill-fg" />
      <path d="M11.5 8.5v15h9.5" fill="none" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" className="stroke-bg" />
      <circle cx="22.5" cy="10" r="2.6" className="fill-accent" />
    </svg>
  );
}
