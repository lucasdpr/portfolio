"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, useSyncExternalStore, type MouseEvent, type ReactNode } from "react";
import { DownloadSimple, List, MagnifyingGlass } from "@phosphor-icons/react";
import { openCommandPalette } from "@/components/ui/command-palette";
import { profile } from "@/lib/data";
import { NAV_SECTIONS, SECTIONS } from "@/lib/navigation";
import { LogoMark } from "./logo";
import { ThemeToggle } from "./theme-toggle";

const noopSubscribe = () => () => {};

/** "⌘K" no Mac, "Ctrl K" no resto (só depois de montar, pra não divergir do HTML do servidor). */
function useShortcutLabel() {
  return useSyncExternalStore(
    noopSubscribe,
    () => (/Mac|iPhone|iPad/.test(navigator.userAgent) ? "⌘K" : "Ctrl K"),
    () => "",
  );
}

/** Seção que está no meio da tela agora (só na home). */
function useActiveSection(enabled: boolean) {
  const [active, setActive] = useState("");

  useEffect(() => {
    if (!enabled) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
          else setActive((current) => (current === entry.target.id ? "" : current));
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    for (const section of SECTIONS) {
      const element = document.getElementById(section.id);
      if (element) observer.observe(element);
    }
    return () => observer.disconnect();
  }, [enabled]);

  return enabled ? active : "";
}

/**
 * Link para uma seção da home. Na própria home é uma âncora comum (rolagem
 * suave do CSS); nas páginas de projeto, volta para a home com transição.
 */
function SectionLink({ id, onHome, className, children, onClick, current }: {
  id: string;
  onHome: boolean;
  className: string;
  children: ReactNode;
  onClick?: (event: MouseEvent<HTMLAnchorElement>) => void;
  current?: boolean;
}) {
  if (onHome) {
    return (
      <a href={`#${id}`} onClick={onClick} aria-current={current ? "true" : undefined} className={className}>
        {children}
      </a>
    );
  }
  return (
    <Link href={`/#${id}`} transitionTypes={["nav-back"]} onClick={onClick} className={className}>
      {children}
    </Link>
  );
}

/** Fecha o menu do celular (popover nativo) ao escolher um destino. */
function closeMenu(event: MouseEvent<HTMLElement>) {
  event.currentTarget.closest<HTMLElement>("[popover]")?.hidePopover();
}

export function SiteHeader() {
  const pathname = usePathname();
  const onHome = pathname === "/";
  const activeOnHome = useActiveSection(onHome);
  const active = onHome ? activeOnHome : pathname.startsWith("/projetos") ? "projetos" : "";
  const shortcut = useShortcutLabel();

  return (
    <header
      className="site-header fixed inset-x-0 top-0 z-50 border-b border-line bg-[color-mix(in_oklab,var(--bg)_78%,transparent)] backdrop-blur-xl"
      style={{ viewTransitionName: "site-header" }}
    >
      <div className="shell flex h-16 items-center gap-6">
        <Link href="/" transitionTypes={onHome ? undefined : ["nav-back"]} className="flex items-center gap-2.5 text-[0.95rem] font-semibold tracking-tight text-fg">
          <LogoMark />
          <span>{profile.shortName}</span>
        </Link>

        <nav aria-label="Seções" className="hidden items-center gap-1 md:flex">
          {NAV_SECTIONS.map((section) => (
            <SectionLink
              key={section.id}
              id={section.id}
              onHome={onHome}
              current={active === section.id}
              className={`relative rounded-lg px-3 py-1.5 text-sm transition-colors ${
                active === section.id ? "text-fg" : "text-muted hover:text-fg"
              }`}
            >
              {section.label}
              <span
                aria-hidden="true"
                className={`absolute inset-x-3 -bottom-[17px] h-px bg-accent transition-transform duration-300 ${active === section.id ? "scale-x-100" : "scale-x-0"}`}
              />
            </SectionLink>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-1.5">
          <button
            type="button"
            onClick={openCommandPalette}
            aria-keyshortcuts="Control+K Meta+K"
            className="hidden h-9 items-center gap-2.5 rounded-[9px] border border-line px-2.5 text-sm text-muted transition-colors hover:border-line-strong hover:text-fg lg:flex"
          >
            <MagnifyingGlass size={15} weight="bold" />
            Buscar
            {shortcut && (
              <kbd aria-hidden="true" className="kbd">
                {shortcut}
              </kbd>
            )}
          </button>
          <ThemeToggle />
          <a
            href={profile.resumeUrl}
            download={profile.resumeFileName}
            className="btn btn-ghost hidden !h-9 !px-3 sm:inline-flex"
          >
            <DownloadSimple size={15} weight="bold" />
            Currículo
          </a>
          <SectionLink id="contato" onHome={onHome} className="btn btn-primary hidden !h-9 !px-3.5 md:inline-flex">
            Contato
          </SectionLink>
          <button
            type="button"
            popoverTarget="menu-celular"
            aria-label="Abrir menu"
            className="flex size-9 items-center justify-center rounded-[9px] text-fg hover:bg-surface-2 md:hidden"
          >
            <List size={20} weight="bold" />
          </button>
        </div>
      </div>

      <div id="menu-celular" popover="auto" className="menu-popover md:hidden">
        <nav aria-label="Menu" className="mx-3 rounded-2xl border border-line-strong bg-surface p-2 shadow-[var(--shadow-lg)]">
          {SECTIONS.map((section) => (
            <SectionLink
              key={section.id}
              id={section.id}
              onHome={onHome}
              onClick={closeMenu}
              className="flex items-center justify-between rounded-xl px-4 py-3 text-[0.95rem] text-fg hover:bg-surface-2"
            >
              {section.label}
            </SectionLink>
          ))}
          <a
            href={profile.resumeUrl}
            download={profile.resumeFileName}
            onClick={closeMenu}
            className="btn btn-primary mt-2 w-full"
          >
            <DownloadSimple size={16} weight="bold" />
            Baixar currículo
          </a>
        </nav>
      </div>
    </header>
  );
}
