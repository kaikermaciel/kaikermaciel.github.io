import type { Metadata } from "next";
import Link from "next/link";
import { certificados } from "@/content/certificados";
import { perfil } from "@/content/perfil";
import { artigo, projetos, secundarios } from "@/content/projetos";
import s from "./direto.module.css";

export const metadata: Metadata = {
  title: "Kaike Maciel — modo direto",
  description: `${perfil.cargo} na ${perfil.empresa}. Projetos, artigo e contato, em texto.`,
};

/** A mesma história da mesa, sem bagunça: para quem tem 90 segundos. */
export default function Direto() {
  return (
    <main className={s.page}>
      <p className={s.back}>
        <Link href="/">← voltar para a mesa</Link>
      </p>

      <header className={s.head}>
        <h1 className={s.name}>{perfil.nome}</h1>
        <p className={s.role}>
          {perfil.cargo} · {perfil.empresa}
        </p>
        <ul className={s.inline}>
          {perfil.atuacao.map((a) => (
            <li key={a}>{a}</li>
          ))}
        </ul>
        <p className={s.links}>
          <a href={perfil.github} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          {perfil.linkedin && (
            <a href={perfil.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
          )}
          {perfil.email && <a href={`mailto:${perfil.email}`}>E-mail</a>}
        </p>
      </header>

      <section aria-labelledby="trajetoria">
        <h2 id="trajetoria" className={s.h2}>
          Projetos principais
        </h2>
        <p className={s.lead}>
          Uma evolução em três passos: no Campus Link aprendi a liderar; no Nemo, a mergulhar em um
          domínio desconhecido; no Levels, a orientar um projeto sem precisar estar no código.
        </p>

        {projetos.map((p) => (
          <article key={p.id} className={s.project} aria-labelledby={`p-${p.id}`}>
            <h3 id={`p-${p.id}`} className={s.h3}>
              {p.nome} <span className={s.ctx}>· {p.contexto}</span>
            </h3>
            <p className={s.meta}>
              <strong>Papel:</strong> {p.papel} · {p.tags.join(", ")}
            </p>
            <dl className={s.dl}>
              <dt>Problema</dt>
              <dd>{p.problema}</dd>
              <dt>O que é</dt>
              <dd>{p.oQueE}</dd>
              <dt>{p.rotuloDesafio}</dt>
              <dd>{p.desafio}</dd>
              <dt>Do que me orgulho</dt>
              <dd>{p.orgulho}</dd>
            </dl>
          </article>
        ))}
      </section>

      <section aria-labelledby="publicacao">
        <h2 id="publicacao" className={s.h2}>
          Publicação
        </h2>
        <article className={s.project}>
          <h3 className={s.h3}>
            <a href={artigo.url} target="_blank" rel="noopener noreferrer">
              {artigo.titulo}
            </a>
          </h3>
          <p className={s.meta}>
            {artigo.evento} · DOI {artigo.doi}
            <br />
            Coautoria: {artigo.autores.join(", ")}
          </p>
          <p>
            {artigo.pergunta} {artigo.oQueFizemos} {artigo.resposta}
          </p>
        </article>
      </section>

      <section aria-labelledby="outros">
        <h2 id="outros" className={s.h2}>
          Outros projetos
        </h2>
        <ul className={s.list}>
          {secundarios.map((d) => (
            <li key={d.nome}>
              <strong>{d.nome}</strong> ({d.stack.join(", ")}): {d.resumo}{" "}
              {d.site && (
                <a href={d.site} target="_blank" rel="noopener noreferrer">
                  site
                </a>
              )}{" "}
              <a href={d.repo} target="_blank" rel="noopener noreferrer">
                código
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="certificados">
        <h2 id="certificados" className={s.h2}>
          Certificados
        </h2>
        <ul className={s.list}>
          {certificados.map((c) => (
            <li key={c.titulo}>
              <strong>{c.titulo}</strong>, {c.emissor} ({c.emitido})
              {c.url ? (
                <>
                  {" "}
                  <a href={c.url} target="_blank" rel="noopener noreferrer">
                    credencial
                  </a>
                </>
              ) : (
                c.credencial && <> · credencial {c.credencial}</>
              )}
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="fora">
        <h2 id="fora" className={s.h2}>
          Fora do trabalho
        </h2>
        <p>
          Sou Caprichoso e tricolor das Laranjeiras. Fora isso: montar playlists de tudo o que é
          jeito, fotografia (edito as minhas), filmes e games de todo tipo (PSN: {perfil.psn}).
        </p>
      </section>
    </main>
  );
}
