"use client";

import { animate, motion, useMotionValue, useReducedMotion } from "framer-motion";
import { useCallback, useEffect, useId, useRef, useState, type CSSProperties, type ReactNode, type RefObject } from "react";
import styles from "./DeskItem.module.css";

export interface DeskItemProps {
  id: string;
  /**
   * Nome acessível. Omitir quando o objeto tem texto visível: aí o nome vem
   * do próprio texto (WCAG 2.5.3, "Label in Name").
   */
  label?: string;
  /** Instrução complementar (aria-describedby): o que acontece ao ativar. */
  hint?: string;
  /** O painel deste objeto está aberto? Usado para a pasta voltar ao lugar ao fechar. */
  aberto?: boolean;
  /** Posição inicial na mesa, em % (desktop). */
  x: number;
  y: number;
  rotate: number;
  /** Largura no desktop (token ou clamp). */
  width: string;
  /** Largura máxima no mobile (padrão: 300px). */
  mobileWidth?: string;
  z: number;
  dragEnabled: boolean;
  constraintsRef: RefObject<HTMLElement | null>;
  onFront: (id: string) => void;
  onActivate: () => void;
  /** Se true, o clique leva o objeto até a luz antes de abrir. */
  revealsUnderLamp?: boolean;
  getLampRect?: () => DOMRect | null;
  registerEl?: (id: string, el: HTMLElement | null) => void;
  /**
   * Controles próprios (links, por exemplo) que ficam por cima do objeto e se movem com ele.
   * Um link não pode ficar dentro de um <button>; com extras, o objeto vira uma moldura
   * arrastável com o botão e os extras lado a lado dentro dela. Passe a prop sempre que o
   * objeto puder ter extras, mesmo quando estiverem ocultos (`false`).
   */
  extras?: ReactNode;
  children: ReactNode;
}

function centerInside(el: HTMLElement, zone: DOMRect): boolean {
  const r = el.getBoundingClientRect();
  const cx = r.left + r.width / 2;
  const cy = r.top + r.height / 2;
  return cx > zone.left && cx < zone.right && cy > zone.top && cy < zone.bottom;
}

export function DeskItem({
  id,
  label,
  hint,
  aberto = false,
  x,
  y,
  rotate,
  width,
  mobileWidth,
  z,
  dragEnabled,
  constraintsRef,
  onFront,
  onActivate,
  revealsUnderLamp = false,
  getLampRect,
  registerEl,
  extras,
  children,
}: DeskItemProps) {
  const reduce = useReducedMotion();
  const hintId = useId();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const elRef = useRef<HTMLElement | null>(null);
  const dragged = useRef(false);
  const [dragging, setDragging] = useState(false);
  /** Onde a pasta estava antes de deslizar até a luz (para voltar depois). */
  const voltarPara = useRef<{ x: number; y: number } | null>(null);
  const estavaAberto = useRef(false);

  useEffect(() => {
    if (estavaAberto.current && !aberto && voltarPara.current) {
      const { x, y } = voltarPara.current;
      voltarPara.current = null;
      const mola = { type: "spring" as const, stiffness: 160, damping: 22 };
      animate(mx, x, mola);
      animate(my, y, mola);
    }
    estavaAberto.current = aberto;
  }, [aberto, mx, my]);

  const setRef = useCallback(
    (el: HTMLElement | null) => {
      elRef.current = el;
      registerEl?.(id, el);
    },
    [id, registerEl],
  );

  const activate = useCallback(() => {
    const el = elRef.current;
    const lamp = getLampRect?.();
    if (revealsUnderLamp && dragEnabled && !reduce && el && lamp && !centerInside(el, lamp)) {
      // desliza a pasta até a luz e só então revela
      const r = el.getBoundingClientRect();
      const dx = lamp.left + lamp.width / 2 - (r.left + r.width / 2);
      const dy = lamp.top + lamp.height / 2 - (r.top + r.height / 2);
      onFront(id);
      voltarPara.current = { x: mx.get(), y: my.get() };
      // Abre quando a pasta chega na luz. Não dependemos da promessa da animação
      // (ela pode não resolver); um temporizador garante a abertura de qualquer jeito.
      let aberto = false;
      const abrir = () => {
        if (aberto) return;
        aberto = true;
        onActivate();
      };
      const mola = { type: "spring" as const, stiffness: 140, damping: 20, restDelta: 1 };
      animate(mx, mx.get() + dx, { ...mola, onComplete: abrir });
      animate(my, my.get() + dy, mola);
      window.setTimeout(abrir, 700);
      return;
    }
    onActivate();
  }, [dragEnabled, getLampRect, id, mx, my, onActivate, onFront, reduce, revealsUnderLamp]);

  const style = {
    "--x": `${x}%`,
    "--y": `${y}%`,
    "--w": width,
    "--wm": mobileWidth,
    zIndex: z,
    x: mx,
    y: my,
    rotate,
  } as unknown as CSSProperties;

  const onClick = () => {
    if (dragged.current) return; // foi um arrasto, não um clique
    activate();
  };

  // Arrastar, flutuar e posicionar: no botão, ou na moldura quando há extras.
  const motionProps = {
    ref: setRef,
    className: styles.item,
    "data-dragging": dragging || undefined,
    style,
    drag: dragEnabled,
    dragConstraints: constraintsRef,
    dragElastic: 0.12,
    dragTransition: { power: 0.25, timeConstant: 220, bounceStiffness: 260, bounceDamping: 18 },
    whileHover: reduce ? undefined : { y: -4, rotate: rotate * 0.6 },
    whileDrag: { scale: 1.05, rotate: 0, cursor: "grabbing" },
    onPointerDown: () => {
      dragged.current = false;
      onFront(id);
    },
    onDragStart: () => {
      dragged.current = true;
      voltarPara.current = null; // a pessoa pegou a pasta: ela decide onde fica
      setDragging(true);
    },
    onDragEnd: () => {
      setDragging(false);
      const el = elRef.current;
      const lamp = getLampRect?.();
      if (revealsUnderLamp && el && lamp && centerInside(el, lamp)) onActivate();
    },
  };

  const hintEl = hint && (
    <span id={hintId} className="sr-only">
      {hint}
    </span>
  );

  // Basta passar a prop (mesmo vazia, como `false`) para a estrutura ficar estável:
  // trocar de button para moldura no meio do uso recriaria o objeto, perdendo foco e animação.
  if (extras !== undefined) {
    return (
      <motion.div {...motionProps}>
        <button
          type="button"
          aria-label={label}
          aria-describedby={hint ? hintId : undefined}
          className={styles.hit}
          onClick={onClick}
        >
          {children}
          {hintEl}
        </button>
        <div
          className={styles.extras}
          onClickCapture={(e) => {
            // soltar o objeto em cima de um link não abre o link
            if (dragged.current) {
              e.preventDefault();
              e.stopPropagation();
            }
          }}
        >
          {extras}
        </div>
      </motion.div>
    );
  }

  return (
    <motion.button
      {...motionProps}
      type="button"
      aria-label={label}
      aria-describedby={hint ? hintId : undefined}
      onClick={onClick}
    >
      {children}
      {hintEl}
    </motion.button>
  );
}
