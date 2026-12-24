"use client";

import { useEffect, useRef, type ReactNode } from "react";
import styles from "./Dialog.module.css";

interface DialogProps {
  open: boolean;
  onClose: () => void;
  /** Nome acessível do diálogo. */
  label: string;
  /** Variação visual do "cenário" em volta do conteúdo. */
  tone?: "lamp" | "riso" | "chart" | "plain";
  children: ReactNode;
}

/**
 * Diálogo modal sobre o <dialog> nativo: foco preso, Esc fecha e o
 * foco volta para o objeto que abriu (comportamento do navegador).
 */
export function Dialog({ open, onClose, label, tone = "plain", children }: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  /** true quando quem fechou foi o código (ex.: um painel abrindo outro). */
  const fechandoPeloCodigo = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (open && !el.open) {
      el.showModal();
      // foco inicial sempre no "fechar" (e não na área rolável do painel)
      closeRef.current?.focus();
    }
    if (!open && el.open) {
      fechandoPeloCodigo.current = true;
      el.close();
    }
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-label={label}
      className={`${styles.dialog} ${styles[tone]}`}
      onClose={() => {
        // o evento "close" chega depois, de forma assíncrona: se fomos nós que
        // fechamos, não avisar o pai (senão ele fecharia o painel que acabou de abrir)
        if (fechandoPeloCodigo.current) {
          fechandoPeloCodigo.current = false;
          return;
        }
        onClose();
      }}
      onClick={(e) => {
        // clique no "fundo" (o próprio <dialog>) fecha
        if (e.target === e.currentTarget) onClose();
      }}
    >
      {open && (
        <div className={styles.inner}>
          <button ref={closeRef} type="button" className={styles.close} onClick={onClose}>
            fechar <span aria-hidden="true">×</span>
          </button>
          {children}
        </div>
      )}
    </dialog>
  );
}
