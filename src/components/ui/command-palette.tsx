"use client";

import { useEffect, useEffectEvent, useMemo, useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import {
  ArrowSquareOut,
  Briefcase,
  Copy,
  DownloadSimple,
  Hash,
  MagnifyingGlass,
  MoonStars,
  type Icon,
} from "@phosphor-icons/react";
import { switchTheme } from "@/components/layout/theme-toggle";
import { profile, projects, socialLinks } from "@/lib/data";
import { projectHref, SECTIONS } from "@/lib/navigation";
import { copyText } from "@/lib/toast";

const OPEN_EVENT = "palette:open";

/** Abre a paleta de qualquer lugar (ex: o botão do cabeçalho). */
export function openCommandPalette() {
  window.dispatchEvent(new Event(OPEN_EVENT));
}

type Command = {
  id: string;
  group: string;
  label: string;
  hint?: string;
  keywords?: string;
  icon: Icon;
  run: () => void;
};

/** Minúsculas e sem acento, pra "trajetoria" achar "Trajetória". */
const normalize = (text: string) =>
  text
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase();

/**
 * Paleta de comandos (⌘K / Ctrl+K) num <dialog> nativo: o navegador cuida do
 * foco preso, do Esc e de deixar o resto da página inerte. Segue o padrão de
 * combobox acessível: o foco fica no campo e as setas movem a opção ativa.
 */
export function CommandPalette() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  // A lista só existe com a paleta aberta: ela tem texto que depende do tema
  // salvo no navegador, que o HTML do servidor não conhece.
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();
  const pathname = usePathname();
  const { resolvedTheme, setTheme } = useTheme();

  const commands = useMemo<Command[]>(() => {
    const goToSection = (id: string) => {
      if (pathname === "/") document.getElementById(id)?.scrollIntoView({ block: "start" });
      else router.push(`/#${id}`, { transitionTypes: ["nav-back"] });
    };
    const links = socialLinks.filter((link) => ["github", "linkedin", "whatsapp"].includes(link.slug));
    return [
      ...SECTIONS.map((section) => ({
        id: `secao-${section.id}`,
        group: "Navegar",
        label: section.label,
        icon: Hash,
        run: () => goToSection(section.id),
      })),
      ...projects.map((project) => ({
        id: `projeto-${project.slug}`,
        group: "Projetos",
        label: project.title,
        hint: project.category === "sistema" ? "Sistema" : "Site",
        keywords: `${project.headline} ${project.tags.join(" ")}`,
        icon: Briefcase,
        run: () => router.push(projectHref(project.slug), { transitionTypes: ["nav-forward"] }),
      })),
      {
        id: "curriculo",
        group: "Ações",
        label: "Baixar currículo",
        hint: "PDF",
        keywords: "cv resume download",
        icon: DownloadSimple,
        run: () => {
          const link = document.createElement("a");
          link.href = profile.resumeUrl;
          link.download = profile.resumeFileName;
          link.click();
        },
      },
      {
        id: "email",
        group: "Ações",
        label: "Copiar e-mail",
        hint: profile.email,
        keywords: "email contato",
        icon: Copy,
        run: () => copyText(profile.email, "E-mail copiado"),
      },
      {
        id: "tema",
        group: "Ações",
        label: resolvedTheme === "dark" ? "Ativar tema claro" : "Ativar tema escuro",
        keywords: "tema dark light modo escuro claro",
        icon: MoonStars,
        run: () => switchTheme(resolvedTheme === "dark" ? "light" : "dark", setTheme),
      },
      ...links.map((link) => ({
        id: `link-${link.slug}`,
        group: "Links",
        label: link.label,
        hint: link.href.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, ""),
        icon: ArrowSquareOut,
        run: () => window.open(link.href, "_blank", "noopener,noreferrer"),
      })),
    ];
  }, [pathname, resolvedTheme, router, setTheme]);

  const results = useMemo(() => {
    const words = normalize(query).split(/\s+/).filter(Boolean);
    if (words.length === 0) return commands;
    return commands.filter((command) => {
      const haystack = normalize(`${command.label} ${command.group} ${command.hint ?? ""} ${command.keywords ?? ""}`);
      return words.every((word) => haystack.includes(word));
    });
  }, [commands, query]);

  function open() {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;
    setQuery("");
    setActiveIndex(0);
    setIsOpen(true);
    dialog.showModal();
    inputRef.current?.focus();
  }

  function close() {
    dialogRef.current?.close();
  }

  /** Fecha o modal (pelo elemento do evento) e só então executa o comando. */
  function run(command: Command, from: Element) {
    from.closest("dialog")?.close();
    // Espera o modal fechar (e o foco voltar) antes de agir.
    requestAnimationFrame(() => command.run());
  }

  // Atalho ⌘K / Ctrl+K e o evento do botão do cabeçalho. useEffectEvent
  // (React 19.2) lê sempre a versão mais nova das funções sem reinscrever.
  const handleShortcut = useEffectEvent((event: KeyboardEvent) => {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
      event.preventDefault();
      if (dialogRef.current?.open) close();
      else open();
    }
  });
  const handleOpenRequest = useEffectEvent(() => open());

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => handleShortcut(event);
    const onOpen = () => handleOpenRequest();
    window.addEventListener("keydown", onKey);
    window.addEventListener(OPEN_EVENT, onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener(OPEN_EVENT, onOpen);
    };
  }, []);

  // Mantém a opção ativa visível na lista.
  useEffect(() => {
    listRef.current?.querySelector(`[data-index="${activeIndex}"]`)?.scrollIntoView({ block: "nearest" });
  }, [activeIndex]);

  function handleKeyDown(event: ReactKeyboardEvent<HTMLInputElement>) {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((index) => (results.length ? (index + 1) % results.length : 0));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((index) => (results.length ? (index - 1 + results.length) % results.length : 0));
    } else if (event.key === "Enter") {
      event.preventDefault();
      const command = results[activeIndex];
      if (command) run(command, event.currentTarget);
    } else if (event.key === "Tab") {
      // O foco fica no campo: as opções são navegadas pelas setas.
      event.preventDefault();
    }
  }

  const active = isOpen ? results[activeIndex] : undefined;

  return (
    <dialog
      ref={dialogRef}
      aria-label="Paleta de comandos"
      onClose={() => setIsOpen(false)}
      onClick={(event) => {
        // Clique fora do painel (no fundo escurecido) fecha.
        if (event.target === dialogRef.current) close();
      }}
      className="modal fixed inset-0 h-dvh w-full"
    >
      <div className="flex h-full items-start justify-center px-4 pt-[12vh]" onClick={(event) => event.target === event.currentTarget && close()}>
        <div className="modal-panel w-full max-w-xl overflow-hidden rounded-2xl border border-line-strong bg-surface shadow-[var(--shadow-lg)]">
          <div className="flex items-center gap-3 border-b border-line px-4">
            <MagnifyingGlass size={18} weight="bold" className="shrink-0 text-muted" />
            <input
              ref={inputRef}
              role="combobox"
              aria-expanded="true"
              aria-controls="paleta-opcoes"
              aria-activedescendant={active ? `paleta-${active.id}` : undefined}
              aria-autocomplete="list"
              aria-label="Buscar seção, projeto ou ação"
              value={query}
              onChange={(event) => {
                setQuery(event.target.value);
                setActiveIndex(0);
              }}
              onKeyDown={handleKeyDown}
              placeholder="Buscar seção, projeto ou ação..."
              className="h-14 w-full bg-transparent text-base text-fg placeholder:text-subtle focus:outline-none"
            />
            <kbd className="kbd hidden sm:inline-flex">Esc</kbd>
          </div>

          <ul ref={listRef} id="paleta-opcoes" role="listbox" aria-label="Resultados" className="max-h-[min(60vh,420px)] overflow-y-auto overscroll-contain p-2">
            {isOpen && results.length === 0 && <li className="px-3 py-8 text-center text-sm text-muted">Nada encontrado para “{query}”.</li>}
            {isOpen && results.map((command, index) => {
              const showGroup = index === 0 || results[index - 1].group !== command.group;
              const selected = index === activeIndex;
              const CommandIcon = command.icon;
              return (
                <li key={command.id} role="presentation">
                  {showGroup && <p className="eyebrow px-3 pb-1.5 pt-3 !text-[0.65rem] !text-subtle">{command.group}</p>}
                  <div
                    id={`paleta-${command.id}`}
                    role="option"
                    aria-selected={selected}
                    data-index={index}
                    onMouseMove={() => setActiveIndex(index)}
                    onClick={(event) => run(command, event.currentTarget)}
                    className={`flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-sm ${selected ? "bg-surface-2 text-fg" : "text-fg/80"}`}
                  >
                    <CommandIcon size={16} weight="bold" className={selected ? "text-accent" : "text-subtle"} />
                    <span className="flex-1 truncate">{command.label}</span>
                    {command.hint && <span className="truncate font-mono text-[11px] text-subtle">{command.hint}</span>}
                  </div>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-4 border-t border-line px-4 py-2.5 font-mono text-[10px] text-subtle">
            <span>↑↓ navegar</span>
            <span>Enter abrir</span>
            <span className="ml-auto">Esc fechar</span>
          </div>
        </div>
      </div>
    </dialog>
  );
}
