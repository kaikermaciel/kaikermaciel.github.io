"use client";

import { useEffect, useRef, useState } from "react";
import { artigo, projetos, secundarios, type ProjetoId } from "@/content/projetos";
import { playlists, spotifyEmbed } from "@/content/midia";
import { perfil } from "@/content/perfil";
import s from "./Album.module.css";

export type Lado = "A" | "B";

interface AlbumProps {
  initialSide: Lado;
  /** Abre já rolado até a faixa oculta 95. */
  toHidden?: boolean;
  onOpenProjeto: (id: ProjetoId) => void;
  onOpenFotos: () => void;
  onOpenArquibancada: () => void;
  onOpenFichas: () => void;
  onOpenArtigo: () => void;
}

export function Album({
  initialSide,
  toHidden = false,
  onOpenProjeto,
  onOpenFotos,
  onOpenArquibancada,
  onOpenFichas,
  onOpenArtigo,
}: AlbumProps) {
  const [side, setSide] = useState<Lado>(initialSide);
  const [progress, setProgress] = useState(0);
  /** Só um player do Spotify por vez, carregado sob demanda. */
  const [tocando, setTocando] = useState<string | null>(null);
  const faceA = useRef<HTMLDivElement>(null);
  const faceB = useRef<HTMLDivElement>(null);
  const hiddenRef = useRef<HTMLElement>(null);

  const activeFace = () => (side === "A" ? faceA.current : faceB.current);

  useEffect(() => {
    if (!(toHidden && side === "B")) return;
    // espera o <dialog> estar visível (showModal roda depois deste efeito)
    const t = window.setTimeout(() => {
      hiddenRef.current?.scrollIntoView({ block: "center" });
      hiddenRef.current?.focus({ preventScroll: true });
    }, 60);
    return () => window.clearTimeout(t);
    // só na abertura
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const el = activeFace();
    if (!el) return;
    const onScroll = () => {
      const max = el.scrollHeight - el.clientHeight;
      setProgress(max > 0 ? Math.round((el.scrollTop / max) * 100) : 0);
    };
    onScroll();
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [side]);

  const scrub = (value: number) => {
    const el = activeFace();
    if (!el) return;
    el.scrollTop = ((el.scrollHeight - el.clientHeight) * value) / 100;
  };

  return (
    <div className={s.album}>
      <div className={s.controls}>
        <div role="group" aria-label="Escolher o lado do disco" className={s.sides}>
          {(["A", "B"] as const).map((l) => (
            <button
              key={l}
              type="button"
              aria-pressed={side === l}
              className={s.sideBtn}
              onClick={() => setSide(l)}
            >
              Lado {l}
            </button>
          ))}
        </div>
        <button
          type="button"
          className={s.flip}
          onClick={() => setSide((v) => (v === "A" ? "B" : "A"))}
        >
          <span className={s.vinyl} aria-hidden="true" />
          virar o disco
        </button>
      </div>

      <div className={s.stage}>
        <div className={s.record} data-side={side}>
          {/* ------------------ LADO A ------------------ */}
          <div ref={faceA} className={s.face} data-face="A" inert={side !== "A"} tabIndex={-1}>
            <header className={s.faceHead}>
              <p className={s.faceKicker}>Kaike Maciel · {perfil.cargo} na {perfil.empresa}</p>
              <h2 className={s.faceTitle}>
                Lado A<span>o que eu faço</span>
              </h2>
            </header>

            <ol className={s.tracks}>
              {projetos.map((p) => (
                <li key={p.id}>
                  <button type="button" className={s.track} onClick={() => onOpenProjeto(p.id)}>
                    <span className={s.trackN}>{p.faixa}</span>
                    <span className={s.trackMain}>
                      <span className={s.trackName}>{p.nome}</span>
                      <span className={s.trackSub}>
                        ({p.licao}) — {p.contexto}
                      </span>
                    </span>
                    <span className={s.trackGo}>ler o encarte →</span>
                  </button>
                </li>
              ))}
            </ol>

            <section className={s.bonus} aria-labelledby="faixa-bonus">
              <h3 id="faixa-bonus" className={s.bonusTitle}>
                faixa bônus — publicado
              </h3>
              <p className={s.paperTitle}>
                <a href={artigo.url} target="_blank" rel="noopener noreferrer">
                  {artigo.titulo}
                </a>
              </p>
              <p className={s.credits}>
                {artigo.evento} · coautoria: {artigo.autores.join(", ")}
              </p>
              <dl className={s.qa}>
                <dt>a pergunta</dt>
                <dd>{artigo.pergunta}</dd>
                <dt>o que fizemos</dt>
                <dd>{artigo.oQueFizemos}</dd>
                <dt>a resposta</dt>
                <dd>{artigo.resposta}</dd>
              </dl>
              <button type="button" className={s.linkBtn} onClick={onOpenArtigo}>
                abrir a pasta do artigo →
              </button>
            </section>

            <section className={s.bonus} aria-labelledby="lados-b-tecnicos">
              <h3 id="lados-b-tecnicos" className={s.bonusTitle}>
                demos & sobras de estúdio
              </h3>
              <ul className={s.demos}>
                {secundarios.map((d) => (
                  <li key={d.nome}>
                    <strong>{d.nome}</strong> — {d.stack.join(", ")}
                  </li>
                ))}
              </ul>
              <button type="button" className={s.linkBtn} onClick={onOpenFichas}>
                abrir o fichário com a história de cada uma →
              </button>
            </section>

            <section className={s.bonus} aria-labelledby="contato-a">
              <h3 id="contato-a" className={s.bonusTitle}>
                contato
              </h3>
              <p className={s.contact}>
                <a href={`mailto:${perfil.email}`}>{perfil.email}</a>
                <a href={perfil.linkedin} target="_blank" rel="noopener noreferrer">
                  LinkedIn
                </a>
                <a href={perfil.github} target="_blank" rel="noopener noreferrer">
                  GitHub
                </a>
              </p>
            </section>

            <p className={s.turnHint}>fim do lado A. vire o disco ⟲</p>
          </div>

          {/* ------------------ LADO B ------------------ */}
          <div ref={faceB} className={`${s.face} ${s.faceB}`} data-face="B" inert={side !== "B"} tabIndex={-1}>
            <header className={s.faceHead}>
              <p className={s.faceKicker}>o lado que não cabe no currículo</p>
              <h2 className={s.faceTitle}>
                Lado B<span>quem eu sou</span>
              </h2>
            </header>

            <section className={s.bSection} aria-labelledby="b-playlists">
              <h3 id="b-playlists" className={s.bTitle}>
                B1 · playlists (eu faço playlist de tudo o que é jeito)
              </h3>
              {playlists.length === 0 ? (
                <p className={s.empty}>
                  fita ainda sem gravação: as playlists de verdade entram aqui em breve.
                </p>
              ) : (
                <ul className={s.playlists}>
                  {playlists.map((p, i) => {
                    const src = spotifyEmbed(p.url);
                    const ativo = tocando === p.url;
                    return (
                      <li key={p.url} className={s.tape}>
                        <div className={s.tapeRow}>
                          <span className={s.tapeSide} aria-hidden="true">
                            {String(i + 1).padStart(2, "0")}
                          </span>
                          <span className={s.tapeTitle}>{p.titulo}</span>
                          <span className={s.tapeActions}>
                            {src && (
                              <button
                                type="button"
                                className={s.tapeBtn}
                                aria-pressed={ativo}
                                onClick={() => setTocando(ativo ? null : p.url)}
                              >
                                {ativo ? "■ parar" : "▶ tocar aqui"}
                                <span className="sr-only">: {p.titulo}</span>
                              </button>
                            )}
                            <a className={s.tapeLink} href={p.url} target="_blank" rel="noopener noreferrer">
                              abrir no Spotify <span aria-hidden="true">↗</span>
                              <span className="sr-only">: {p.titulo} (abre em nova aba)</span>
                            </a>
                          </span>
                        </div>
                        {ativo && src && (
                          <iframe
                            className={s.player}
                            title={`Player do Spotify: ${p.titulo}`}
                            src={src}
                            width="100%"
                            height="152"
                            allow="autoplay; encrypted-media; clipboard-write; fullscreen; picture-in-picture"
                          />
                        )}
                      </li>
                    );
                  })}
                </ul>
              )}
            </section>

            <section className={s.bSection} aria-labelledby="b-fotos">
              <h3 id="b-fotos" className={s.bTitle}>
                B2 · fotografia
              </h3>
              <p>Fotos minhas, editadas por mim — o próximo passo é uma câmera melhor.</p>
              <button type="button" className={s.linkBtn} onClick={onOpenFotos}>
                ver as polaroids →
              </button>
            </section>

            <section className={s.bSection} aria-labelledby="b-arquibancada">
              <h3 id="b-arquibancada" className={s.bTitle}>
                B3 · arquibancada
              </h3>
              <p>Sou Caprichoso. E sou tricolor das Laranjeiras.</p>
              <button type="button" className={s.linkBtn} onClick={onOpenArquibancada}>
                ir para a arquibancada →
              </button>
            </section>

            <section className={s.bSection} aria-labelledby="b-games">
              <h3 id="b-games" className={s.bTitle}>
                B4 · player 2
              </h3>
              <p>
                Jogo de tudo. PSN: <strong>{perfil.psn}</strong>
              </p>
            </section>

            <p className={s.turnHint}>fim do lado B.</p>
            <div className={s.silence} aria-hidden="true">
              <span>— silêncio —</span>
            </div>

            <section ref={hiddenRef} className={s.hidden} tabIndex={-1} aria-labelledby="faixa-95">
              <h3 id="faixa-95" className={s.hiddenTitle}>
                faixa 95 <span>(oculta)</span>
              </h3>
              <p>
                Você ficou até depois do silêncio. Pouca gente fica. Se quiser continuar a conversa
                jogando alguma coisa: <strong>{perfil.psn}</strong>.
              </p>
            </section>
          </div>
        </div>
      </div>

      <label className={s.scrub}>
        <span className={s.scrubLabel}>posição na faixa</span>
        <input
          type="range"
          min={0}
          max={100}
          value={progress}
          onChange={(e) => scrub(Number(e.target.value))}
          aria-valuetext={`${progress}% do lado ${side}`}
        />
      </label>
    </div>
  );
}
