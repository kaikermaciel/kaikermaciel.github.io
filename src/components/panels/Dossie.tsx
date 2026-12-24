"use client";

import { useState } from "react";
import { artigo, projetos, type Projeto, type ProjetoId } from "@/content/projetos";
import s from "./Dossie.module.css";

export function Dossie({ projeto, onGo }: { projeto: Projeto; onGo: (id: ProjetoId) => void }) {
  const [xray, setXray] = useState(false);
  const idx = projetos.findIndex((p) => p.id === projeto.id);
  const next = projetos[idx + 1];

  return (
    <article className={s.sheet} aria-labelledby={`dossie-${projeto.id}`}>
      <header className={s.head}>
        <p className={s.kicker}>
          pasta {String(projeto.faixa).padStart(2, "0")} · {projeto.contexto}
        </p>
        <h2 id={`dossie-${projeto.id}`} className={s.title}>
          {projeto.nome}
        </h2>
        <p className={s.lesson}>“{projeto.licao}”</p>
        {projeto.carimbo && <p className={s.stamp}>{projeto.carimbo}</p>}
      </header>

      <dl className={s.tech}>
        <div>
          <dt>meu papel</dt>
          <dd>{projeto.papel}</dd>
        </div>
        <div>
          <dt>palavras-chave</dt>
          <dd>{projeto.tags.join(" · ")}</dd>
        </div>
      </dl>

      <div className={s.grid}>
        <section className={s.block}>
          <h3>O problema</h3>
          <p>{projeto.problema}</p>
        </section>
        <section className={s.block}>
          <h3>O que é</h3>
          <p>{projeto.oQueE}</p>
        </section>
        <section className={`${s.block} ${s.postit}`}>
          <h3>{projeto.rotuloDesafio}</h3>
          <p>{projeto.desafio}</p>
        </section>
        <section className={`${s.block} ${s.postit} ${s.postitPink}`}>
          <h3>Do que me orgulho</h3>
          <p>{projeto.orgulho}</p>
        </section>
      </div>

      {projeto.raioX && (
        <section className={s.xraySection}>
          <button
            type="button"
            className={s.xrayToggle}
            aria-expanded={xray}
            aria-controls={`xray-${projeto.id}`}
            onClick={() => setXray((v) => !v)}
          >
            {xray ? "desligar o raio-X" : "passar no raio-X: ver o que tem por baixo do papel"}
          </button>
          <div id={`xray-${projeto.id}`} hidden={!xray}>
            <ol className={s.xray}>
              {projeto.raioX.map((etapa, i) => (
                <li key={etapa}>
                  <span className={s.xrayN}>{String(i + 1).padStart(2, "0")}</span>
                  {etapa}
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      <footer className={s.foot}>
        <p className={s.threadLabel}>o fio que liga as pastas</p>
        <ol className={s.thread}>
          {projetos.map((p) => (
            <li key={p.id} aria-current={p.id === projeto.id ? "step" : undefined}>
              <button type="button" onClick={() => onGo(p.id)} disabled={p.id === projeto.id}>
                <span className={s.threadName}>{p.nome}</span>
                <span className={s.threadLesson}>{p.licao}</span>
              </button>
            </li>
          ))}
        </ol>
        {next && (
          <button type="button" className={s.next} onClick={() => onGo(next.id)}>
            próxima pasta: {next.nome} →
          </button>
        )}
      </footer>
    </article>
  );
}

/** A pasta do artigo: mesma luz, outra estrutura (pergunta → método → resposta). */
export function DossieArtigo() {
  return (
    <article className={s.sheet} aria-labelledby="dossie-artigo">
      <header className={s.head}>
        <p className={s.kicker}>pasta 04 · SBESC 2025 · SBC</p>
        <h2 id="dossie-artigo" className={s.title}>
          Artigo publicado
        </h2>
        <p className={`${s.stamp} ${s.stampLow}`}>PUBLICADO</p>
      </header>

      <p className={s.paperTitle}>{artigo.titulo}</p>

      <dl className={s.tech}>
        <div>
          <dt>autoria</dt>
          <dd>Coautor, com {artigo.autores.filter((a) => a !== "Kaike Maciel").join(", ")}</dd>
        </div>
        <div>
          <dt>onde</dt>
          <dd>
            {artigo.evento} · DOI {artigo.doi}
          </dd>
        </div>
      </dl>

      <div className={s.grid}>
        <section className={s.block}>
          <h3>A pergunta</h3>
          <p>{artigo.pergunta}</p>
        </section>
        <section className={s.block}>
          <h3>O que fizemos</h3>
          <p>{artigo.oQueFizemos}</p>
        </section>
        <section className={`${s.block} ${s.postit}`}>
          <h3>A resposta</h3>
          <p>{artigo.resposta}</p>
        </section>
      </div>

      <footer className={s.foot}>
        <a className={s.next} href={artigo.url} target="_blank" rel="noopener noreferrer">
          ler o artigo completo →
        </a>
      </footer>
    </article>
  );
}
