import { Section, SectionHeading } from "@/components/ui/section";
import { timeline } from "@/lib/data";

/** Trajetória em formato de changelog: data à esquerda, marco à direita. */
export function Timeline() {
  return (
    <Section id="trajetoria" label="Trajetória">
      <SectionHeading label="Trajetória" title="O caminho até aqui.">
        Os marcos da minha trajetória como desenvolvedor.
      </SectionHeading>

      <ol className="relative mt-14 border-t border-line">
        {timeline.map((item, index) => (
          <li key={item.title} className="reveal grid gap-3 border-b border-line py-8 md:grid-cols-[12rem_minmax(0,1fr)] md:gap-10">
            <p className="flex items-center gap-3 font-mono text-sm text-muted">
              <span
                aria-hidden="true"
                className={`size-2 rounded-full ${index === timeline.length - 1 ? "pulse bg-accent" : "border border-line-strong"}`}
              />
              {item.period}
            </p>
            <div>
              <h3 className="text-xl font-semibold tracking-tight text-fg">{item.title}</h3>
              <p className="mt-1 text-sm text-subtle">{item.place}</p>
              <p className="mt-3 max-w-2xl leading-relaxed text-muted">{item.description}</p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
