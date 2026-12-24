"use client";

import { useEffect, useState } from "react";
import { projetos } from "@/content/projetos";
import s from "./Teia.module.css";

interface Ponto {
  x: number;
  y: number;
}

/**
 * Fios vermelhos que ligam as pastas na ordem da evolução.
 * Acompanha as pastas em tempo real enquanto elas são arrastadas.
 */
export function Teia({
  on,
  desk: deskEl,
  getEl,
}: {
  on: boolean;
  desk: HTMLElement | null;
  getEl: (id: string) => HTMLElement | undefined;
}) {
  const [pts, setPts] = useState<Ponto[]>([]);

  useEffect(() => {
    if (!on) return;
    let raf = 0;
    const tick = () => {
      const desk = deskEl?.getBoundingClientRect();
      if (desk) {
        const next: Ponto[] = [];
        for (const p of projetos) {
          const r = getEl(p.id)?.getBoundingClientRect();
          if (r) next.push({ x: r.left - desk.left + r.width / 2, y: r.top - desk.top + r.height / 2 });
        }
        setPts((prev) =>
          prev.length === next.length && prev.every((q, i) => q.x === next[i]?.x && q.y === next[i]?.y)
            ? prev
            : next,
        );
      }
      raf = requestAnimationFrame(tick);
    };
    tick();
    return () => cancelAnimationFrame(raf);
  }, [on, deskEl, getEl]);

  if (!on || pts.length < 2) return null;

  const segs = pts.slice(1).map((b, i) => {
    const a = pts[i] as Ponto;
    const mx = (a.x + b.x) / 2;
    const my = (a.y + b.y) / 2 + 60; // fio com peso, cai um pouco
    return { d: `M${a.x},${a.y} Q${mx},${my} ${b.x},${b.y}`, mx, my: (a.y + b.y) / 2 + 30, i };
  });

  return (
    <svg className={s.svg} aria-hidden="true">
      {segs.map((sg) => (
        <g key={sg.i}>
          <path d={sg.d} className={s.thread} />
          <text x={sg.mx} y={sg.my} className={s.label}>
            {sg.i === 0 ? "liderar → mergulhar" : "mergulhar → orientar"}
          </text>
        </g>
      ))}
      {pts.map((p, i) => (
        <circle key={i} cx={p.x} cy={p.y} r={7} className={s.pin} />
      ))}
    </svg>
  );
}

/* Teia desenhada (geometria própria): raios + anéis. */
export function TeiaIcon() {
  const raios = Array.from({ length: 7 }, (_, i) => (i * Math.PI) / 12);
  const aneis = [22, 44, 66, 88];
  return (
    <svg viewBox="0 0 100 100" className={s.icon} aria-hidden="true" focusable="false">
      {raios.map((a) => (
        <line key={a} x1="0" y1="0" x2={Math.cos(a) * 110} y2={Math.sin(a) * 110} />
      ))}
      {aneis.map((r) => (
        <polyline
          key={r}
          points={raios.map((a) => `${(Math.cos(a) * r).toFixed(1)},${(Math.sin(a) * r).toFixed(1)}`).join(" ")}
        />
      ))}
    </svg>
  );
}
