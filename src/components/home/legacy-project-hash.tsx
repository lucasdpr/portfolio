"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { projectHref } from "@/lib/navigation";

/**
 * Links antigos (/#projeto-nexus), que podem estar em currículos e e-mails já
 * enviados, continuam funcionando: levam à página nova do projeto.
 */
export function LegacyProjectHash({ slugs }: { slugs: string[] }) {
  const router = useRouter();

  useEffect(() => {
    function redirect() {
      const match = window.location.hash.match(/^#projeto-(.+)$/);
      if (!match) return;
      const slug = decodeURIComponent(match[1]);
      if (slugs.includes(slug)) router.replace(projectHref(slug));
    }
    redirect();
    // Também quando só o "#" muda com a home já aberta.
    window.addEventListener("hashchange", redirect);
    return () => window.removeEventListener("hashchange", redirect);
  }, [router, slugs]);

  return null;
}
