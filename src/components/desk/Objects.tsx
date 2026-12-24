import Image from "next/image";
import type { Festa } from "@/content/festas";
import type { Foto } from "@/content/midia";
import { Chapeu } from "./Festa";
import { Estrela } from "@/components/panels/Arquibancada";
import s from "./Objects.module.css";

/* Raio rabiscado — referência ao 95, desenhado à mão (SVG próprio). */
export function Bolt({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 40 60" aria-hidden="true" focusable="false">
      <path d="M24 2 L6 34 H19 L13 58 L35 22 H22 Z" fill="currentColor" />
    </svg>
  );
}

/* ---------- Pasta de projeto ---------- */
export function Folder({
  numero,
  nome,
  contexto,
  licao,
  carimbo,
  tone,
}: {
  numero: number;
  nome: string;
  contexto: string;
  licao: string;
  carimbo?: string;
  tone: "a" | "b" | "c" | "artigo";
}) {
  return (
    <span className={s.folder} data-tone={tone}>
      <span className={s.folderTab}>{String(numero).padStart(2, "0")}</span>
      <span className={s.folderBody}>
        <span className={s.folderCtx}>{contexto}</span>
        <span className={s.folderName}>{nome}</span>
        <span className={s.folderHand}>“{licao}”</span>
        <span className={s.folderHint} aria-hidden="true">
          arraste até a luz →
        </span>
      </span>
      {carimbo && <span className={s.stamp}>{carimbo}</span>}
    </span>
  );
}

/* ---------- Pilha de polaroids ---------- */
export function PolaroidStack({ fotos }: { fotos: Foto[] }) {
  const slots = [0, 1, 2];
  return (
    <span className={s.polaroids}>
      {slots.map((i) => {
        const f = fotos[i];
        return (
          <span key={i} className={s.polaroid} style={{ ["--i" as string]: i }} aria-hidden="true">
            <span className={s.polaroidPic}>
              {f ? (
                <Image src={f.depois} alt="" fill sizes="160px" style={{ objectFit: "cover" }} />
              ) : (
                <span className={s.developing}>revelando…</span>
              )}
            </span>
          </span>
        );
      })}
      <span className={s.polaroidNote}>fotos que eu editei</span>
    </span>
  );
}

/* ---------- Fita cassete ---------- */
export function Cassette() {
  return (
    <span className={s.cassette}>
      <span className={s.cassetteLabel}>
        <span className={s.cassetteSide}>A / B</span>
        <span className={s.cassetteHand}>kaike — mixtape</span>
      </span>
      <span className={s.cassetteWindow} aria-hidden="true">
        <span className={s.reel} />
        <span className={s.reel} />
      </span>
      <span className={s.cassetteFoot} aria-hidden="true" />
    </span>
  );
}

/* ---------- Flâmula azul e branca (Caprichoso) ---------- */
export function Flamula() {
  return (
    <span className={s.flamula} aria-hidden="true">
      <span className={s.flamulaPole} />
      <span className={s.flamulaFlag}>
        <Estrela className={s.flamulaStar} />
        <span className={s.flamulaText}>caprichoso</span>
      </span>
    </span>
  );
}

/* ---------- Cachecol tricolor (Fluminense) ---------- */
export function Cachecol() {
  return (
    <span className={s.cachecol} aria-hidden="true">
      <span className={s.cachecolBody}>
        <span className={s.cachecolText}>TRICOLOR</span>
      </span>
    </span>
  );
}

/* ---------- Mancha de tinta (gatilho do Rorschach) ---------- */
export function Mancha() {
  return (
    <span className={s.mancha} aria-hidden="true">
      <span className={s.manchaBlot} />
      <span className={s.manchaNote}>o que você vê?</span>
    </span>
  );
}

/* ---------- Crachá ClearIT (vira ao clicar) ---------- */
export function Badge({
  flipped,
  nome,
  cargo,
  empresa,
  atuacao,
  festa,
}: {
  flipped: boolean;
  nome: string;
  cargo: string;
  empresa: string;
  atuacao: readonly string[];
  /** Data comemorativa: põe um chapéu na foto. */
  festa?: Festa | null;
}) {
  return (
    <span className={s.badgeWrap}>
      <span className={s.lanyard} aria-hidden="true" />
      <span className={s.badge} data-flipped={flipped || undefined}>
        <span className={s.badgeFront}>
          <span className={s.badgeCo}>{empresa}</span>
          <span className={s.badgePhoto}>
            <Image src="/kaike-avatar.png" alt="" fill sizes="96px" />
            {festa && <Chapeu festa={festa} />}
          </span>
          <span className={s.badgeName}>{nome}</span>
          <span className={s.badgeRole}>{cargo}</span>
          <span className={s.badgeHint}>
            vire <span aria-hidden="true">→</span>
          </span>
        </span>
        <span className={s.badgeBack}>
          <span className={s.badgeBackTitle}>o que o cargo não conta:</span>
          {atuacao.map((a) => (
            <span key={a} className={s.badgeItem}>
              {a}
            </span>
          ))}
        </span>
      </span>
    </span>
  );
}

/* Contatos no verso do crachá. Ficam fora do botão do crachá (link não pode ficar dentro de botão). */
export function BadgeLinks({ linkedin, github, email }: { linkedin: string; github: string; email: string }) {
  return (
    <span className={s.badgeLinks}>
      <span className={s.badgeLinksTitle} aria-hidden="true">
        me acha:
      </span>
      <span className={s.badgeLinksRow}>
        <a href={linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn (abre em nova aba)" title="LinkedIn">
          in
        </a>
        <a href={github} target="_blank" rel="noopener noreferrer" aria-label="GitHub (abre em nova aba)" title="GitHub">
          gh
        </a>
        <a href={`mailto:${email}`} aria-label={`E-mail: ${email}`} title={email}>
          @
        </a>
      </span>
    </span>
  );
}

/* ---------- Controle (genérico, desenho próprio) ---------- */
export function Controller({ open, psn }: { open: boolean; psn: string }) {
  return (
    <span className={s.controllerWrap} aria-hidden="true">
      {open && (
        <span className={s.bubble}>
          PSN: <strong>{psn}</strong>
          <br />
          <span className={s.bubbleHand}>jogo de tudo. me chama.</span>
        </span>
      )}
      <svg className={s.controller} viewBox="0 0 220 130" focusable="false">
        <path
          d="M60 18 H160 C190 18 206 40 212 72 C218 104 206 124 188 124 C172 124 164 110 152 98 H68 C56 110 48 124 32 124 C14 124 2 104 8 72 C14 40 30 18 60 18 Z"
          fill="var(--c-ink)"
        />
        <circle cx="62" cy="62" r="16" fill="var(--c-ink-soft)" />
        <rect x="56" y="48" width="12" height="28" rx="2" fill="var(--c-paper-raw)" />
        <rect x="48" y="56" width="28" height="12" rx="2" fill="var(--c-paper-raw)" />
        <circle cx="164" cy="50" r="7" fill="var(--c-red)" />
        <circle cx="180" cy="64" r="7" fill="var(--c-yellow)" />
        <circle cx="148" cy="64" r="7" fill="var(--c-paper-raw)" />
        <circle cx="164" cy="78" r="7" fill="var(--c-paper-raw)" />
        <circle cx="92" cy="92" r="11" fill="var(--c-ink-soft)" />
        <circle cx="128" cy="92" r="11" fill="var(--c-ink-soft)" />
      </svg>
    </span>
  );
}

/* ---------- Fichas (projetos secundários + artigo) ---------- */
export function FichaStack({ total, certificados }: { total: number; certificados: number }) {
  return (
    <span className={s.fichas}>
      <span className={s.ficha} aria-hidden="true" />
      <span className={s.ficha} aria-hidden="true" />
      <span className={s.fichaTop}>
        <span className={s.fichaTitle}>fichário</span>
        <span className={s.fichaLine}>+ {total} coisas que eu fiz</span>
        <span className={s.fichaLine}>(bots, grafos e um freela)</span>
        <span className={s.fichaLine}>+ {certificados} certificados</span>
      </span>
    </span>
  );
}

/* ---------- Adesivo 95 ---------- */
export function Sticker95() {
  return (
    <span className={s.sticker} aria-hidden="true">
      <span className={s.stickerNum}>95</span>
      <Bolt className={s.stickerBolt} />
    </span>
  );
}
