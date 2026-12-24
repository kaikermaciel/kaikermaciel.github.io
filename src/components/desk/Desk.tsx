"use client";

import { MotionConfig } from "framer-motion";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useState, useSyncExternalStore } from "react";
import { fotos } from "@/content/midia";
import { festaDaUrl, festaDoDia, type Festa } from "@/content/festas";
import { certificados } from "@/content/certificados";
import { perfil } from "@/content/perfil";
import { artigo, projetos, secundarios, type ProjetoId } from "@/content/projetos";
import { Dialog } from "@/components/ui/Dialog";
import { Album, type Lado } from "@/components/panels/Album";
import { Dossie, DossieArtigo } from "@/components/panels/Dossie";
import { Fichas, Fotos } from "@/components/panels/Paginas";
import { Arquibancada } from "@/components/panels/Arquibancada";
import { Rorschach, type Leitura } from "@/components/panels/Rorschach";
import { DeskItem } from "./DeskItem";
import {
  Badge,
  BadgeLinks,
  Cachecol,
  Cassette,
  Controller,
  FichaStack,
  Flamula,
  Folder,
  Mancha,
  PolaroidStack,
  Sticker95,
} from "./Objects";
import { FestaCena, FestaRecado } from "./Festa";
import { Teia, TeiaIcon } from "./Teia";
import s from "./Desk.module.css";

type Painel =
  | { k: "projeto"; id: ProjetoId }
  | { k: "artigo" }
  | { k: "album"; lado: Lado; oculta?: boolean }
  | { k: "arquibancada" }
  | { k: "rorschach" }
  | { k: "fotos" }
  | { k: "fichas" };

/** Posições iniciais no desktop (%), rotação e largura. Uma mesa bagunçada, mas pensada. */
const LAYOUT = {
  "campus-link": { x: 5, y: 22, r: -4, w: "clamp(220px, 20vw, 300px)" },
  nemo: { x: 14, y: 47, r: 3, w: "clamp(220px, 20vw, 300px)" },
  levels: { x: 27, y: 19, r: -2, w: "clamp(220px, 20vw, 300px)" },
  // o artigo começa já dentro da luz da luminária: em destaque
  artigo: { x: 58, y: 40, r: -3, w: "clamp(220px, 20vw, 300px)" },
  cracha: { x: 50, y: 4, r: 6, w: "clamp(150px, 11vw, 180px)", m: "190px" },
  flamula: { x: 63, y: 5, r: -10, w: "clamp(150px, 12vw, 190px)", m: "230px" },
  cachecol: { x: 71, y: 85, r: -5, w: "clamp(200px, 16vw, 250px)", m: "270px" },
  mancha: { x: 21, y: 90, r: 0, w: "clamp(150px, 11vw, 170px)", m: "200px" },
  fichas: { x: 42, y: 50, r: 5, w: "clamp(220px, 17vw, 270px)", m: "270px" },
  fita: { x: 33, y: 74, r: -6, w: "clamp(210px, 16vw, 250px)", m: "260px" },
  fotos: { x: 5, y: 68, r: 4, w: "clamp(170px, 13vw, 210px)", m: "230px" },
  controle: { x: 57, y: 80, r: 8, w: "clamp(160px, 12vw, 200px)", m: "220px" },
  adesivo: { x: 91, y: 74, r: 0, w: "clamp(70px, 5vw, 86px)", m: "96px" },
} as const;

type ItemId = keyof typeof LAYOUT;

// Data comemorativa: lida no navegador de quem visita (o site é estático; no build a data
// ficaria congelada). No HTML gerado não há festa; ela aparece assim que a página hidrata.
const semAssinatura = () => () => {};
const semFestaNoServidor = (): Festa | null => null;
const festaNoNavegador = (): Festa | null => {
  const daUrl = festaDaUrl(window.location.search);
  return daUrl === undefined ? festaDoDia() : daUrl;
};

const TONS = ["a", "b", "c"] as const;

export function Desk() {
  // Elementos guardados em estado (e não em refs) para serem lidos com segurança fora do render.
  const [deskEl, setDeskEl] = useState<HTMLDivElement | null>(null);
  const [lampEl, setLampEl] = useState<HTMLDivElement | null>(null);
  const [els] = useState(() => new Map<string, HTMLElement>());
  const deskBox = useMemo(() => ({ current: deskEl }), [deskEl]);

  const [z, setZ] = useState<Record<string, number>>({});
  const [painel, setPainel] = useState<Painel | null>(null);
  const [cracha, setCracha] = useState(false);
  const [controle, setControle] = useState(false);
  const [teia, setTeia] = useState(false);
  const [lit, setLit] = useState(false);
  const [canDrag, setCanDrag] = useState(false);
  const festa = useSyncExternalStore(semAssinatura, festaNoNavegador, semFestaNoServidor);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const update = () => setCanDrag(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  // Links diretos: /?abrir=nemo, /?abrir=lado-b, /?abrir=arquibancada ...
  useEffect(() => {
    const alvo = new URLSearchParams(window.location.search).get("abrir");
    if (!alvo) return;
    const proj = projetos.find((p) => p.id === alvo);
    const mapa: Record<string, Painel> = {
      artigo: { k: "artigo" },
      album: { k: "album", lado: "A" },
      "lado-a": { k: "album", lado: "A" },
      "lado-b": { k: "album", lado: "B" },
      "95": { k: "album", lado: "B", oculta: true },
      arquibancada: { k: "arquibancada" },
      rorschach: { k: "rorschach" },
      fotos: { k: "fotos" },
      fichas: { k: "fichas" },
      certificados: { k: "fichas" },
    };
    const destino: Painel | undefined = proj ? { k: "projeto", id: proj.id } : mapa[alvo];
    if (!destino) return;
    // abre depois da primeira pintura, para a mesa aparecer por trás
    const t = window.setTimeout(() => {
      if (destino.k === "projeto" || destino.k === "artigo") setLit(true);
      setPainel(destino);
    }, 0);
    return () => window.clearTimeout(t);
  }, []);

  const toFront = useCallback((id: string) => {
    setZ((prev) => ({ ...prev, [id]: Math.max(20, ...Object.values(prev)) + 1 }));
  }, []);

  const register = useCallback(
    (id: string, el: HTMLElement | null) => {
      if (el) els.set(id, el);
      else els.delete(id);
    },
    [els],
  );

  const getEl = useCallback((id: string) => els.get(id), [els]);
  const getLampRect = useCallback(() => lampEl?.getBoundingClientRect() ?? null, [lampEl]);

  const abrirProjeto = useCallback((id: ProjetoId) => {
    setLit(true);
    setPainel({ k: "projeto", id });
  }, []);

  const abrirArtigo = useCallback(() => {
    setLit(true);
    setPainel({ k: "artigo" });
  }, []);

  const fechar = useCallback(() => {
    setPainel(null);
    setLit(false);
  }, []);

  const onLeitura = (l: Leitura) => {
    if (l === "rede") abrirProjeto("nemo");
    if (l === "aranha") {
      fechar();
      setTeia(true);
    }
    if (l === "carro") setPainel({ k: "album", lado: "B", oculta: true });
    if (l === "camera") setPainel({ k: "fotos" });
    if (l === "boi") setPainel({ k: "arquibancada" });
  };

  const common = (id: ItemId) => {
    const p = LAYOUT[id];
    return {
      id,
      x: p.x,
      y: p.y,
      rotate: p.r,
      width: p.w,
      mobileWidth: "m" in p ? p.m : undefined,
      z: z[id] ?? 10,
      dragEnabled: canDrag,
      constraintsRef: deskBox,
      onFront: toFront,
      registerEl: register,
    };
  };

  const projetoAberto = painel?.k === "projeto" ? projetos.find((p) => p.id === painel.id) : undefined;

  return (
    <MotionConfig reducedMotion="user">
      <main id="mesa" className={s.room}>
        <div ref={setDeskEl} className={s.desk} data-lit={lit || undefined}>
          {/* ---------- cabeçalho: etiquetas de rotulador ---------- */}
          <header className={s.header}>
            <h1 className={s.tape}>
              <span className={s.tapeMain}>{perfil.nome.toUpperCase()}</span>
              <span className={s.tapeSub}>
                {perfil.cargo.toLowerCase()} · {perfil.empresa}
              </span>
            </h1>
            <p className={s.note}>
              pode mexer em tudo.
              <br />
              sério.
            </p>
            {festa && <FestaRecado festa={festa} />}
          </header>

          {festa && <FestaCena festa={festa} />}

          <nav className={s.nav} aria-label="Atalhos">
            <Link href="/direto" className={s.direto}>
              <span>
                modo direto <span aria-hidden="true">↗</span>
              </span>
              <span className={s.diretoSub}>tudo em texto, sem bagunça</span>
            </Link>
          </nav>

          <button
            type="button"
            className={s.web}
            aria-pressed={teia}
            aria-label={teia ? "Soltar a teia que liga os projetos" : "Puxar a teia: ver o fio que liga os três projetos"}
            onClick={() => setTeia((v) => !v)}
          >
            <TeiaIcon />
          </button>

          {/* ---------- luminária ---------- */}
          <div className={s.lampHead} aria-hidden="true" />
          <div ref={setLampEl} className={s.lampZone} aria-hidden="true">
            <span className={s.lampHint}>solte uma pasta aqui, embaixo da luz</span>
          </div>

          {/* ---------- objetos ---------- */}
          <ul className={s.items} aria-label="Objetos na mesa">
            {projetos.map((p, i) => (
              <li key={p.id} className={s.li}>
                <DeskItem
                  {...common(p.id)}
                  hint={`Pasta ${p.faixa}. Pressione Enter, ou arraste até a luz, para abrir o dossiê.`}
                  revealsUnderLamp
                  getLampRect={getLampRect}
                  aberto={painel?.k === "projeto" && painel.id === p.id}
                  onActivate={() => abrirProjeto(p.id)}
                >
                  <Folder
                    numero={p.faixa}
                    nome={p.nome}
                    contexto={p.contexto}
                    licao={p.licao}
                    carimbo={p.carimbo}
                    tone={TONS[i % 3] ?? "a"}
                  />
                </DeskItem>
              </li>
            ))}

            <li className={s.li}>
              <DeskItem
                {...common("artigo")}
                hint={`Pasta especial, já sob a luz: artigo publicado no ${artigo.evento}. Pressione Enter para abrir o dossiê.`}
                revealsUnderLamp
                getLampRect={getLampRect}
                aberto={painel?.k === "artigo"}
                onActivate={abrirArtigo}
              >
                <Folder
                  numero={4}
                  nome="Artigo"
                  contexto="SBESC 2025 · SBC"
                  licao="dá pra rodar LLM sem GPU?"
                  carimbo="PUBLICADO"
                  tone="artigo"
                />
              </DeskItem>
            </li>

            <li className={s.li}>
              <DeskItem
                {...common("fita")}
                hint="Fita cassete: abre o álbum, com trabalho no Lado A e vida no Lado B."
                onActivate={() => setPainel({ k: "album", lado: "A" })}
              >
                <Cassette />
              </DeskItem>
            </li>

            <li className={s.li}>
              <DeskItem
                {...common("fotos")}
                hint="Pilha de polaroids: abre as fotos com o antes e o depois da edição."
                onActivate={() => setPainel({ k: "fotos" })}
              >
                <PolaroidStack fotos={fotos} />
              </DeskItem>
            </li>

            <li className={s.li}>
              <DeskItem
                {...common("cracha")}
                hint={
                  cracha
                    ? "Crachá virado: no verso, links para LinkedIn, GitHub e e-mail. Pressione Enter para desvirar."
                    : "Crachá. Pressione Enter para virar e ver os contatos."
                }
                onActivate={() => setCracha((v) => !v)}
                extras={
                  cracha && <BadgeLinks linkedin={perfil.linkedin} github={perfil.github} email={perfil.email} />
                }
              >
                <Badge
                  flipped={cracha}
                  nome={perfil.nome}
                  cargo={perfil.cargo}
                  empresa={perfil.empresa}
                  atuacao={perfil.atuacao}
                  festa={festa}
                />
              </DeskItem>
            </li>

            <li className={s.li}>
              <DeskItem
                {...common("flamula")}
                label="Flâmula azul e branca com estrela: sou Caprichoso. Abrir a arquibancada."
                onActivate={() => setPainel({ k: "arquibancada" })}
              >
                <Flamula />
              </DeskItem>
            </li>

            <li className={s.li}>
              <DeskItem
                {...common("cachecol")}
                label="Cachecol grená, verde e branco: sou tricolor das Laranjeiras. Abrir a arquibancada."
                onActivate={() => setPainel({ k: "arquibancada" })}
              >
                <Cachecol />
              </DeskItem>
            </li>

            <li className={s.li}>
              <DeskItem
                {...common("mancha")}
                label="Mancha de tinta derramada na mesa: o que você vê?"
                onActivate={() => setPainel({ k: "rorschach" })}
              >
                <Mancha />
              </DeskItem>
            </li>

            <li className={s.li}>
              <DeskItem
                {...common("fichas")}
                hint={`Fichário com ${secundarios.length} projetos secundários e ${certificados.length} certificados. Pressione Enter para abrir.`}
                onActivate={() => setPainel({ k: "fichas" })}
              >
                <FichaStack total={secundarios.length} certificados={certificados.length} />
              </DeskItem>
            </li>

            <li className={s.li}>
              <DeskItem
                {...common("controle")}
                label={controle ? `PSN: ${perfil.psn} jogo de tudo. me chama. Controle de videogame: esconder.` : "Controle de videogame: ver meu PSN."}
                onActivate={() => setControle((v) => !v)}
              >
                <Controller open={controle} psn={perfil.psn} />
              </DeskItem>
            </li>

            <li className={s.li}>
              <DeskItem
                {...common("adesivo")}
                label="Adesivo 95: ir direto para a faixa oculta."
                onActivate={() => setPainel({ k: "album", lado: "B", oculta: true })}
              >
                <Sticker95 />
              </DeskItem>
            </li>
          </ul>

          <Teia on={teia} desk={deskEl} getEl={getEl} />
          <p className="sr-only" aria-live="polite">
            {teia ? "Teia puxada: Campus Link, depois Nemo, depois Levels. Liderar, mergulhar, orientar." : ""}
          </p>
        </div>

        {/* ---------- painéis ---------- */}
        <Dialog open={!!projetoAberto} onClose={fechar} label={`Dossiê: ${projetoAberto?.nome ?? ""}`} tone="lamp">
          {projetoAberto && <Dossie key={projetoAberto.id} projeto={projetoAberto} onGo={abrirProjeto} />}
        </Dialog>

        <Dialog open={painel?.k === "artigo"} onClose={fechar} label="Dossiê: artigo publicado" tone="lamp">
          {painel?.k === "artigo" && <DossieArtigo />}
        </Dialog>

        <Dialog open={painel?.k === "album"} onClose={fechar} label="Álbum Lado A / Lado B" tone="riso">
          {painel?.k === "album" && (
            <Album
              key={`${painel.lado}-${painel.oculta ? "95" : ""}`}
              initialSide={painel.lado}
              toHidden={painel.oculta}
              onOpenProjeto={abrirProjeto}
              onOpenFotos={() => setPainel({ k: "fotos" })}
              onOpenArquibancada={() => setPainel({ k: "arquibancada" })}
              onOpenFichas={() => setPainel({ k: "fichas" })}
              onOpenArtigo={abrirArtigo}
            />
          )}
        </Dialog>

        <Dialog open={painel?.k === "arquibancada"} onClose={fechar} label="Arquibancada: Caprichoso e Fluminense">
          <Arquibancada />
        </Dialog>

        <Dialog open={painel?.k === "rorschach"} onClose={fechar} label="Teste de manchas: o que você vê?" tone="chart">
          <Rorschach onLeitura={onLeitura} />
        </Dialog>

        <Dialog open={painel?.k === "fotos"} onClose={fechar} label="Câmara escura: fotos">
          <Fotos />
        </Dialog>

        <Dialog open={painel?.k === "fichas"} onClose={fechar} label="Fichário: projetos secundários">
          <Fichas />
        </Dialog>
      </main>
    </MotionConfig>
  );
}
