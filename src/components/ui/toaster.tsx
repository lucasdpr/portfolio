"use client";

import { useEffect, useState } from "react";
import { CheckCircle } from "@phosphor-icons/react";
import { TOAST_EVENT, type ToastDetail } from "@/lib/toast";

/**
 * Avisos curtos no rodapé da tela (ex: "E-mail copiado"). Qualquer parte da
 * página chama `showToast` (lib/toast.ts). A região é `aria-live`, então
 * leitores de tela também anunciam o aviso.
 */
export function Toaster() {
  const [toast, setToast] = useState<{ id: number; message: string } | null>(null);

  useEffect(() => {
    let timer = 0;
    function handleToast(event: Event) {
      const { message } = (event as CustomEvent<ToastDetail>).detail;
      setToast({ id: Date.now(), message });
      window.clearTimeout(timer);
      timer = window.setTimeout(() => setToast(null), 2600);
    }
    window.addEventListener(TOAST_EVENT, handleToast);
    return () => {
      window.removeEventListener(TOAST_EVENT, handleToast);
      window.clearTimeout(timer);
    };
  }, []);

  return (
    <div aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-6 z-[95] flex justify-center px-4">
      {toast && (
        <div
          key={toast.id}
          className="toast flex items-center gap-2.5 rounded-xl border border-line-strong bg-surface px-4 py-3 text-sm font-medium text-fg shadow-[var(--shadow-lg)]"
        >
          <CheckCircle size={18} weight="fill" className="text-ok" />
          {toast.message}
        </div>
      )}
    </div>
  );
}
