/** Primeiro item para quem navega pelo teclado: pula o menu e vai direto ao conteúdo. */
export function SkipLink() {
  return (
    <a
      href="#conteudo"
      className="btn btn-accent fixed left-4 top-3 z-[100] -translate-y-20 shadow-lg transition-transform focus:translate-y-0"
    >
      Pular para o conteúdo
    </a>
  );
}
