import type { CSSProperties } from "react";
import type { Festa } from "@/content/festas";
import s from "./Festa.module.css";

/* Decorações de datas comemorativas. Desenho próprio (SVG e CSS), só enfeite:
   nada aqui recebe clique nem foco, e tudo fica atrás dos objetos da mesa. */

/* ---------- Varal: luzinhas (Natal) ou bandeirinhas (aniversário) ---------- */
const VAOS = 4;
const ALTURA = 56; // px: o fio cai no máximo FUNDO px entre dois pregos
const TOPO = 4;
const FUNDO = 30;

/** Altura do fio (px) num ponto t (0 a 1) de um vão: curva quadrática, igual à do SVG. */
const alturaNoVao = (t: number) => TOPO + 2 * t * (1 - t) * (2 * FUNDO);

function Varal({ tipo }: { tipo: "luzes" | "bandeirinhas" }) {
  const porVao = tipo === "luzes" ? 7 : 6;
  const cores = tipo === "luzes" ? ["red", "yellow", "green", "white"] : ["red", "yellow", "blue", "green", "postit"];
  const pecas: { x: number; y: number; cor: string; par: boolean }[] = [];
  for (let v = 0; v < VAOS; v++) {
    for (let i = 1; i <= porVao; i++) {
      const t = i / (porVao + 1);
      const n = pecas.length;
      pecas.push({ x: ((v + t) / VAOS) * 100, y: alturaNoVao(t), cor: cores[n % cores.length] ?? "red", par: n % 2 === 1 });
    }
  }
  let fio = `M0 ${TOPO}`;
  for (let v = 0; v < VAOS; v++) {
    const x0 = (v / VAOS) * 100;
    const w = 100 / VAOS;
    fio += ` Q${x0 + w / 2} ${TOPO + 2 * FUNDO} ${x0 + w} ${TOPO}`;
  }

  return (
    <div className={s.varal} style={{ height: ALTURA } as CSSProperties}>
      <svg className={s.fio} viewBox={`0 0 100 ${ALTURA}`} preserveAspectRatio="none" focusable="false">
        <path d={fio} fill="none" stroke="var(--c-ink)" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
      </svg>
      {pecas.map((p, i) => (
        <span
          key={i}
          className={tipo === "luzes" ? s.luz : s.bandeirinha}
          data-cor={p.cor}
          data-par={p.par || undefined}
          style={{ left: `${p.x}%`, top: p.y, animationDelay: `${(i % 5) * 0.35}s` } as CSSProperties}
        />
      ))}
    </div>
  );
}

/* ---------- Halloween ---------- */
function Aranha() {
  return (
    <span className={s.aranha}>
      <span className={s.aranhaFio} />
      <svg className={s.aranhaCorpo} viewBox="0 0 40 34" focusable="false">
        <g stroke="var(--c-ink)" strokeWidth="2" fill="none" strokeLinecap="round">
          <path d="M14 14 Q6 8 2 12 M14 17 Q5 16 1 20 M15 20 Q7 24 4 30 M16 22 Q11 28 10 33" />
          <path d="M26 14 Q34 8 38 12 M26 17 Q35 16 39 20 M25 20 Q33 24 36 30 M24 22 Q29 28 30 33" />
        </g>
        <ellipse cx="20" cy="19" rx="8" ry="9" fill="var(--c-ink)" />
        <circle cx="20" cy="9" r="5" fill="var(--c-ink)" />
        <circle cx="18" cy="8.5" r="1.2" fill="var(--c-paper)" />
        <circle cx="22" cy="8.5" r="1.2" fill="var(--c-paper)" />
      </svg>
    </span>
  );
}

function Morcego({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 64 28" focusable="false">
      <path
        d="M32 9 C30 6 29 5 28 7 C22 2 12 2 2 8 C8 9 10 13 9 17 C13 14 17 15 19 19 C22 16 26 16 28 20 C29 18 30 17 32 17 C34 17 35 18 36 20 C38 16 42 16 45 19 C47 15 51 14 55 17 C54 13 56 9 62 8 C52 2 42 2 36 7 C35 5 34 6 32 9 Z"
        fill="var(--c-ink)"
      />
    </svg>
  );
}

export function Abobora({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 44" aria-hidden="true" focusable="false">
      <path d="M24 9 C25 5 27 2 31 1" stroke="var(--c-flu-verde)" strokeWidth="3" fill="none" strokeLinecap="round" />
      <ellipse cx="14" cy="26" rx="12" ry="15" fill="var(--c-abobora-escura)" />
      <ellipse cx="34" cy="26" rx="12" ry="15" fill="var(--c-abobora-escura)" />
      <ellipse cx="24" cy="26" rx="13" ry="16" fill="var(--c-abobora)" />
      <path d="M15 21 L20 26 L12 26 Z M33 21 L36 26 L28 26 Z" fill="var(--c-ink)" />
      <path d="M12 31 Q24 40 36 31 L32 32 L30 35 L27 33 L24 36 L21 33 L18 35 L16 32 Z" fill="var(--c-ink)" />
    </svg>
  );
}

/* ---------- Aniversário: confete espalhado (posições fixas, para não mudar a cada visita) ---------- */
const CONFETE = Array.from({ length: 46 }, (_, i) => {
  const a = (i * 37) % 100;
  const b = (i * 61 + 17) % 100;
  return { x: (a + (i % 3) * 7) % 98, y: (b * 0.97 + (i % 4) * 3) % 98, r: (i * 47) % 180, cor: i % 5 };
});

function Confete() {
  return (
    <div className={s.confete}>
      {CONFETE.map((c, i) => (
        <span
          key={i}
          className={s.papel}
          data-cor={c.cor}
          data-redondo={i % 4 === 0 || undefined}
          style={{ left: `${c.x}%`, top: `${c.y}%`, rotate: `${c.r}deg` } as CSSProperties}
        />
      ))}
    </div>
  );
}

/** A cena da festa, espalhada pela mesa (atrás dos objetos). */
export function FestaCena({ festa }: { festa: Festa }) {
  return (
    <div className={s.cena} data-festa={festa} aria-hidden="true">
      {festa === "natal" && <Varal tipo="luzes" />}
      {festa === "aniversario" && (
        <>
          <Confete />
          <Varal tipo="bandeirinhas" />
        </>
      )}
      {festa === "halloween" && (
        <>
          <Aranha />
          <Morcego className={s.morcego1} />
          <Morcego className={s.morcego2} />
          <Morcego className={s.morcego3} />
        </>
      )}
    </div>
  );
}

const RECADO: Record<Festa, string> = {
  halloween: "gostosuras ou travessuras?",
  natal: "feliz natal e boas festas!",
  aniversario: "hoje é meu aniversário!",
};

/** Recadinho escrito à mão, junto do cabeçalho. É texto de verdade (leitores de tela leem). */
export function FestaRecado({ festa }: { festa: Festa }) {
  return (
    <p className={s.recado} data-festa={festa}>
      {festa === "halloween" && <Abobora className={s.recadoAbobora} />}
      {RECADO[festa]}
    </p>
  );
}

/** Chapéu da festa, por cima da foto do crachá. */
export function Chapeu({ festa }: { festa: Festa }) {
  return (
    <svg className={s.chapeu} data-festa={festa} viewBox="0 0 100 80" aria-hidden="true" focusable="false">
      {festa === "natal" && (
        <>
          <path d="M18 62 Q30 18 62 10 Q86 6 92 34 L84 40 Q78 24 66 26 Q74 44 82 62 Z" fill="var(--c-red)" />
          <rect x="12" y="56" width="76" height="16" rx="8" fill="var(--c-white)" />
          <circle cx="88" cy="40" r="9" fill="var(--c-white)" />
        </>
      )}
      {festa === "halloween" && (
        <>
          <ellipse cx="50" cy="68" rx="48" ry="9" fill="var(--c-bruxa)" />
          <path d="M28 66 L52 8 Q58 0 66 6 Q58 8 60 18 L72 66 Z" fill="var(--c-bruxa)" />
          <path d="M32 56 L70 56 L72 64 L30 64 Z" fill="var(--c-abobora)" />
          <rect x="46" y="55" width="10" height="10" fill="none" stroke="var(--c-yellow)" strokeWidth="2.5" />
        </>
      )}
      {festa === "aniversario" && (
        <>
          <path d="M30 70 L50 8 L70 70 Z" fill="var(--c-yellow)" />
          <path d="M44 26 L56 26 L59 36 L41 36 Z M37 48 L63 48 L66 58 L34 58 Z" fill="var(--c-red)" />
          <ellipse cx="50" cy="70" rx="21" ry="5" fill="var(--c-capri)" />
          <circle cx="50" cy="8" r="7" fill="var(--c-capri)" />
        </>
      )}
    </svg>
  );
}
