"use client";

import Image from "next/image";
import { useState } from "react";
import { fotos } from "@/content/midia";
import { secundarios } from "@/content/projetos";
import { AntesDepois } from "./AntesDepois";
import { CertificadosSecao } from "./Certificados";
import s from "./Paginas.module.css";

/* ---------------- Fotos ---------------- */
export function Fotos() {
  const [atual, setAtual] = useState(0);
  const foto = fotos[atual];

  if (!foto) {
    return (
      <article className={s.darkroom} aria-labelledby="fotos-titulo">
        <h2 id="fotos-titulo" className={s.darkTitle}>
          câmara escura
        </h2>
        <p className={s.darkText}>
          As fotos ainda estão no revelador. Em breve: 5 a 7 fotos minhas, com o antes e o depois da edição.
        </p>
      </article>
    );
  }

  return (
    <article className={s.darkroom} aria-labelledby="fotos-titulo">
      <h2 id="fotos-titulo" className={s.darkTitle}>
        câmara escura
      </h2>
      <p className={s.darkText}>arraste a régua: de um lado o que a câmera viu, do outro o que eu vi.</p>
      <AntesDepois key={foto.depois} foto={foto} />
      <ol className={s.contact} aria-label="Folha de contato">
        {fotos.map((f, i) => (
          <li key={f.depois}>
            <button
              type="button"
              aria-current={i === atual ? "true" : undefined}
              aria-label={`Foto ${i + 1} de ${fotos.length}: ${f.alt}`}
              onClick={() => setAtual(i)}
            >
              <Image src={f.depois} alt="" width={96} height={72} style={{ objectFit: "cover" }} />
            </button>
          </li>
        ))}
      </ol>
    </article>
  );
}

/* ---------------- Fichário ---------------- */
export function Fichas() {
  return (
    <article className={s.fichario} aria-labelledby="fichas-titulo">
      <h2 id="fichas-titulo" className={s.pageTitle}>
        fichário
      </h2>
      <ul className={s.cards}>
        {secundarios.map((d) => (
          <li key={d.nome} className={s.card}>
            <h3 className={s.cardTitle}>{d.nome}</h3>
            <p>{d.resumo}</p>
            <p className={s.cardMeta}>{d.stack.join(" · ")}</p>
            <p className={s.cardLinks}>
              {d.site && (
                <a href={d.site} target="_blank" rel="noopener noreferrer">
                  ver no ar
                </a>
              )}
              <a href={d.repo} target="_blank" rel="noopener noreferrer">
                código
              </a>
            </p>
          </li>
        ))}
      </ul>
      <CertificadosSecao />
    </article>
  );
}
