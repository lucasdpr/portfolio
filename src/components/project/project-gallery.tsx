"use client";

import Image from "next/image";
import { useLayoutEffect, useRef, useState, type KeyboardEvent } from "react";
import { ArrowLeft, ArrowRight, ArrowsOut, X } from "@phosphor-icons/react";
import type { SizedImage } from "@/lib/projects";

/**
 * Outras telas do projeto. Clicar abre a tela grande num <dialog> nativo
 * (foco preso, Esc fecha, fundo inerte); as setas trocam de tela.
 */
export function ProjectGallery({ images, title }: { images: SizedImage[]; title: string }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [current, setCurrent] = useState(0);
  const image = images[current];

  // Com Cache Components, a página fica escondida (não desmontada) ao
  // navegar: fecha o modal para ele não "voltar aberto" nem travar a rolagem.
  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    return () => dialog?.close();
  }, []);

  function open(index: number) {
    setCurrent(index);
    dialogRef.current?.showModal();
  }

  function step(direction: 1 | -1) {
    setCurrent((index) => (index + direction + images.length) % images.length);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDialogElement>) {
    if (event.key === "ArrowRight") step(1);
    else if (event.key === "ArrowLeft") step(-1);
  }

  return (
    <>
      <ul className="grid gap-4 sm:grid-cols-2">
        {images.map((item, index) => (
          <li key={item.src}>
            <button
              type="button"
              onClick={() => open(index)}
              aria-label={`Ampliar a tela ${index + 1} de ${images.length} do ${title}`}
              className="group relative block w-full overflow-hidden rounded-xl border border-line bg-window text-left"
            >
              <Image
                src={item.src}
                alt=""
                width={item.width}
                height={item.height}
                sizes="(min-width: 1024px) 28rem, (min-width: 640px) 50vw, 100vw"
                className="aspect-[16/10] w-full object-cover object-left-top transition-transform duration-500 group-hover:scale-[1.02]"
              />
              <span className="absolute right-3 top-3 flex size-8 items-center justify-center rounded-lg border border-line-strong bg-bg/80 text-fg opacity-0 backdrop-blur transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                <ArrowsOut size={15} weight="bold" />
              </span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        aria-label={`Telas do ${title}`}
        onKeyDown={handleKeyDown}
        onClick={(event) => event.target === event.currentTarget && dialogRef.current?.close()}
        className="modal fixed inset-0 h-dvh w-full"
      >
        <div
          className="modal-panel flex h-full flex-col items-center justify-center gap-4 p-4 sm:p-8"
          onClick={(event) => event.target === event.currentTarget && dialogRef.current?.close()}
        >
          {image && (
            <Image
              src={image.src}
              alt={`${title}: tela ${current + 1} de ${images.length}`}
              width={image.width}
              height={image.height}
              sizes="100vw"
              className="max-h-[80dvh] w-auto max-w-full rounded-xl border border-line-strong object-contain shadow-[var(--shadow-lg)]"
            />
          )}
          <div className="flex items-center gap-2 rounded-xl border border-line-strong bg-surface p-1.5">
            {images.length > 1 && (
              <button type="button" onClick={() => step(-1)} aria-label="Tela anterior" className="btn btn-ghost btn-icon !h-9 !w-9">
                <ArrowLeft size={16} weight="bold" />
              </button>
            )}
            <span className="px-2 font-mono text-xs text-muted">
              {current + 1} / {images.length}
            </span>
            {images.length > 1 && (
              <button type="button" onClick={() => step(1)} aria-label="Próxima tela" className="btn btn-ghost btn-icon !h-9 !w-9">
                <ArrowRight size={16} weight="bold" />
              </button>
            )}
            <button type="button" onClick={() => dialogRef.current?.close()} aria-label="Fechar" className="btn btn-primary btn-icon !h-9 !w-9">
              <X size={16} weight="bold" />
            </button>
          </div>
        </div>
      </dialog>
    </>
  );
}
