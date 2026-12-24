"use client";

import Image from "next/image";
import { useId, useState, type CSSProperties } from "react";
import type { Foto } from "@/content/midia";
import s from "./AntesDepois.module.css";

/**
 * Comparador antes/depois: a foto editada por cima, recortada pela régua.
 * A régua é um <input type="range"> transparente esticado sobre a imagem:
 * funciona com mouse, toque e teclado (setas) sem JavaScript de arrasto.
 */
export function AntesDepois({ foto }: { foto: Foto }) {
  const id = useId();
  const [pos, setPos] = useState(50);

  return (
    <figure className={s.wrap}>
      <div
        className={s.frame}
        style={
          {
            aspectRatio: `${foto.largura} / ${foto.altura}`,
            // cabe na altura da tela sem faixas pretas, mesmo nas fotos em pé
            width: `min(100%, calc(68dvh * ${foto.largura} / ${foto.altura}))`,
            "--pos": `${pos}%`,
          } as CSSProperties
        }
      >
        <Image
          className={s.img}
          src={foto.antes}
          alt={`Antes da edição: ${foto.alt}`}
          fill
          sizes="(max-width: 768px) 92vw, 820px"
        />
        <div className={s.after}>
          <Image
            className={s.img}
            src={foto.depois}
            alt={`Depois da edição: ${foto.alt}${foto.notaEdicao ? ` Na edição, ${foto.notaEdicao}` : ""}`}
            fill
            sizes="(max-width: 768px) 92vw, 820px"
          />
        </div>

        <span className={`${s.tag} ${s.tagBefore}`} aria-hidden="true">
          antes
        </span>
        <span className={`${s.tag} ${s.tagAfter}`} aria-hidden="true">
          depois
        </span>
        <span className={s.handle} aria-hidden="true" />

        <label htmlFor={id} className="sr-only">
          Régua de comparação: arraste para a esquerda para ver mais da foto editada
        </label>
        <input
          id={id}
          className={s.range}
          type="range"
          min={0}
          max={100}
          value={pos}
          onChange={(e) => setPos(Number(e.target.value))}
          aria-valuetext={`${100 - pos}% da foto editada visível`}
        />
      </div>
      {(foto.legenda || foto.notaEdicao) && (
        <figcaption className={s.caption}>
          {foto.legenda}
          {foto.notaEdicao && <span className={s.nota}>na edição: {foto.notaEdicao}</span>}
        </figcaption>
      )}
    </figure>
  );
}
