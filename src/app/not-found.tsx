import Link from "next/link";
import { ArrowLeft, Briefcase } from "@phosphor-icons/react/dist/ssr";

/** Página de endereço inexistente (link quebrado ou digitado errado). */
export default function NotFound() {
  return (
    <section className="shell flex min-h-[80svh] flex-col justify-center pb-16 pt-32">
      <p className="eyebrow flex items-center gap-2.5">
        <span aria-hidden="true" className="size-1.5 rounded-[2px] bg-accent" />
        Erro 404
      </p>
      <h1 className="display mt-6 max-w-[14ch] text-fg">Essa página não existe.</h1>
      <p className="lead mt-6 max-w-md">
        O link pode estar quebrado ou ter sido digitado errado. O que você procura provavelmente está na página inicial.
      </p>
      <div className="mt-10 flex flex-wrap gap-3">
        <Link href="/" className="btn btn-primary">
          <ArrowLeft size={15} weight="bold" /> Voltar ao início
        </Link>
        <Link href="/#projetos" className="btn btn-ghost">
          <Briefcase size={15} weight="bold" /> Ver projetos
        </Link>
      </div>
    </section>
  );
}
