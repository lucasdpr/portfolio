/**
 * Número que conta ao abrir a página (CSS puro, ver `.countup-*` em
 * globals.css). O valor real fica no HTML: leitor de tela e navegadores sem
 * suporte veem o número certo, sem animação.
 */
export function CountUp({ value }: { value: string }) {
  const match = value.match(/^(\d+)(.*)$/);
  if (!match) return <>{value}</>;
  const to = Number(match[1]);
  const suffix = match[2];
  // Anos contam a partir de perto (2020 → 2027), não do zero.
  const from = to > 1900 && to < 2100 ? to - 7 : 0;
  return (
    <>
      <span className="countup-text">{value}</span>
      <span
        aria-hidden="true"
        className="countup-anim"
        data-suffix={suffix}
        style={{ ["--to" as string]: to, ["--from" as string]: from }}
      />
    </>
  );
}
