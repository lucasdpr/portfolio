"use client";

import { useSyncExternalStore } from "react";
import { profile } from "@/lib/data";

const formatter = new Intl.DateTimeFormat("pt-BR", {
  hour: "2-digit",
  minute: "2-digit",
  timeZone: profile.timeZone,
});

function subscribe(callback: () => void) {
  const id = window.setInterval(callback, 15_000);
  return () => window.clearInterval(id);
}

/** Hora atual na cidade do perfil. No HTML do servidor sai "--:--". */
export function LocalTime() {
  const time = useSyncExternalStore(subscribe, () => formatter.format(new Date()), () => "--:--");
  return (
    <time suppressHydrationWarning className="tabular-nums">
      {time}
    </time>
  );
}
