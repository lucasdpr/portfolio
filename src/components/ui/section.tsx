import type { ReactNode } from "react";

/** Seção da home: linha no topo com os "+" da grade e espaçamento padrão. */
export function Section({ id, label, children, className = "" }: { id: string; label: string; children: ReactNode; className?: string }) {
  return (
    <section id={id} aria-label={label} className={`border-t border-line ${className}`}>
      <div className="shell cross py-24 md:py-32">{children}</div>
    </section>
  );
}

/** Rótulo + título + texto de apoio, no começo de cada seção. */
export function SectionHeading({ label, title, children, className = "" }: { label: string; title: ReactNode; children?: ReactNode; className?: string }) {
  return (
    <div className={`reveal max-w-2xl ${className}`}>
      <p className="eyebrow flex items-center gap-2.5">
        <span aria-hidden="true" className="size-1.5 rounded-[2px] bg-accent" />
        {label}
      </p>
      <h2 className="h2 mt-5">{title}</h2>
      {children && <div className="lead mt-5">{children}</div>}
    </div>
  );
}
