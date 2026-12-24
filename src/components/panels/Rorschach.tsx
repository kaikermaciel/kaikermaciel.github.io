"use client";

import { useId, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import s from "./Rorschach.module.css";

export type Leitura = "rede" | "aranha" | "carro" | "camera" | "boi";

const LEITURAS: { id: Leitura; rotulo: string; nota: string; acao: string }[] = [
  {
    id: "rede",
    rotulo: "uma rede neural",
    nota: "Visitante vê conexões onde só há tinta. Provável pessoa dev. Encaminhar para a pasta 02, onde a IA faz o trabalho pesado.",
    acao: "abrir a pasta do Nemo",
  },
  {
    id: "aranha",
    rotulo: "uma aranha",
    nota: "Visitante vê uma aranha. Observação: o analista também viu. Encaminhar para a teia que liga as pastas da mesa.",
    acao: "puxar a teia",
  },
  {
    id: "carro",
    rotulo: "um carro em alta velocidade",
    nota: "Visitante vê velocidade. Recomenda-se procurar o número 95, ou ouvir o lado B até depois do silêncio.",
    acao: "ir para a faixa 95",
  },
  {
    id: "camera",
    rotulo: "uma câmera",
    nota: "Visitante vê uma lente. Encaminhar para as polaroids em cima da mesa.",
    acao: "ver as fotos",
  },
  {
    id: "boi",
    rotulo: "um boi",
    nota: "Visitante vê um boi. Pergunta de controle: de que cor? Se respondeu azul, encaminhar para a arquibancada.",
    acao: "ir para a arquibancada",
  },
];

export function Rorschach({ onLeitura }: { onLeitura: (l: Leitura) => void }) {
  const uid = useId().replace(/:/g, "");
  const reduce = useReducedMotion();
  const [warp, setWarp] = useState({ freq: 0.022, scale: 70 });
  const [escolha, setEscolha] = useState<Leitura | null>(null);
  const frame = useRef<number | null>(null);

  const onMove = (e: React.PointerEvent<SVGSVGElement>) => {
    if (reduce) return;
    const r = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width; // 0..1
    const py = (e.clientY - r.top) / r.height;
    if (frame.current) cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() =>
      setWarp({ freq: 0.014 + py * 0.018, scale: 50 + Math.abs(px - 0.5) * 120 }),
    );
  };

  const atual = LEITURAS.find((l) => l.id === escolha);

  return (
    <article className={s.chart} aria-labelledby={`ror-${uid}`}>
      <header className={s.head}>
        <p className={s.meta}>prontuário nº 95 · sessão extra</p>
        <h2 id={`ror-${uid}`} className={s.title}>
          O que você vê?
        </h2>
        <p className={s.instr}>Mexa o cursor sobre a mancha. Ela muda com você.</p>
      </header>

      <svg
        className={s.blot}
        viewBox="0 0 400 280"
        role="img"
        aria-label="Mancha de tinta simétrica que se deforma com o movimento do cursor"
        onPointerMove={onMove}
      >
        <defs>
          <filter id={`ink-${uid}`} x="-20%" y="-20%" width="140%" height="140%">
            <feTurbulence type="fractalNoise" baseFrequency={warp.freq} numOctaves={4} seed={95} />
            <feDisplacementMap in="SourceGraphic" scale={warp.scale} />
            <feGaussianBlur stdDeviation="0.6" />
          </filter>
          <clipPath id={`half-${uid}`}>
            <rect x="0" y="0" width="200" height="280" />
          </clipPath>
        </defs>
        <g id={`side-${uid}`} clipPath={`url(#half-${uid})`}>
          <g filter={`url(#ink-${uid})`} fill="var(--c-bic)">
            <ellipse cx="170" cy="130" rx="60" ry="80" />
            <ellipse cx="110" cy="90" rx="46" ry="30" />
            <ellipse cx="96" cy="180" rx="40" ry="36" />
            <circle cx="150" cy="232" r="22" />
            <circle cx="60" cy="130" r="14" />
            <circle cx="130" cy="44" r="12" />
            <circle cx="190" cy="20" r="8" />
            <ellipse cx="40" cy="200" rx="10" ry="18" />
            <circle cx="186" cy="262" r="9" />
          </g>
        </g>
        <use href={`#side-${uid}`} transform="translate(400 0) scale(-1 1)" />
      </svg>

      <fieldset className={s.choices}>
        <legend className={s.legend}>eu vejo…</legend>
        {LEITURAS.map((l) => (
          <label key={l.id} className={s.choice}>
            <input
              type="radio"
              name={`leitura-${uid}`}
              value={l.id}
              checked={escolha === l.id}
              onChange={() => setEscolha(l.id)}
            />
            {l.rotulo}
          </label>
        ))}
      </fieldset>

      <div aria-live="polite">
        {atual && (
          <div className={s.note}>
            <p className={s.noteLabel}>anotação do analista:</p>
            <p className={s.noteText}>{atual.nota}</p>
            <button type="button" className={s.go} onClick={() => onLeitura(atual.id)}>
              {atual.acao} →
            </button>
          </div>
        )}
      </div>
    </article>
  );
}
