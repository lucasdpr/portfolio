import Image from "next/image";
import type { SizedImage } from "@/lib/projects";

/**
 * Print do projeto preenchendo o espaço (object-cover, alinhado no topo).
 * Sem print, uma arte gerada com a cor e a inicial do projeto.
 */
export function ProjectShot({
  image,
  title,
  accent,
  sizes,
  alt = "",
  priority = false,
  className = "",
}: {
  image: SizedImage | null;
  title: string;
  accent: string;
  sizes: string;
  alt?: string;
  priority?: boolean;
  className?: string;
}) {
  if (!image) {
    return (
      <div
        className={`absolute inset-0 flex items-center justify-center ${className}`}
        style={{ background: `radial-gradient(circle at 30% 20%, ${accent}55, transparent 70%)` }}
      >
        <span className="text-7xl font-semibold text-fg/70">{title.charAt(0)}</span>
      </div>
    );
  }
  return (
    <Image
      src={image.src}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority}
      className={`object-cover object-left-top ${className}`}
    />
  );
}
