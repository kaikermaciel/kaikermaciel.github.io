import { arquibancada } from "@/content/midia";
import s from "./Arquibancada.module.css";

/* Estrela desenhada (geometria própria, sem escudo nem marca oficial). */
function Estrela({ className }: { className?: string }) {
  const pts = Array.from({ length: 10 }, (_, i) => {
    const r = i % 2 === 0 ? 50 : 20;
    const a = (Math.PI / 5) * i - Math.PI / 2;
    return `${(50 + r * Math.cos(a)).toFixed(1)},${(50 + r * Math.sin(a)).toFixed(1)}`;
  }).join(" ");
  return (
    <svg className={className} viewBox="0 0 100 100" aria-hidden="true" focusable="false">
      <polygon points={pts} fill="currentColor" />
    </svg>
  );
}

/** Duas arquibancadas, lado a lado: azul e branco | grená, verde e branco. */
export function Arquibancada() {
  const [capri, flu] = arquibancada;
  return (
    <article className={s.stands} aria-labelledby="arquibancada-titulo">
      <h2 id="arquibancada-titulo" className="sr-only">
        Arquibancada: Caprichoso e Fluminense
      </h2>

      <section className={s.capri} aria-labelledby="arq-capri">
        <Estrela className={s.star} />
        <p className={s.ctx}>{capri.contexto}</p>
        <h3 id="arq-capri" className={s.name}>
          {capri.nome}
        </h3>
        <p className={s.hand}>{capri.frase}</p>
        <p className={s.colors}>{capri.cores}</p>
      </section>

      <section className={s.flu} aria-labelledby="arq-flu">
        <div className={s.label}>
          <p className={s.ctxDark}>{flu.contexto}</p>
          <h3 id="arq-flu" className={s.nameDark}>
            {flu.nome}
          </h3>
          <p className={s.handDark}>{flu.frase}</p>
          <p className={s.colorsDark}>{flu.cores}</p>
        </div>
      </section>
    </article>
  );
}

export { Estrela };
