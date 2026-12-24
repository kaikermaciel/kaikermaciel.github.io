/**
 * Datas comemorativas da mesa. Os períodos incluem o primeiro e o último dia e valem
 * na data local de quem visita (o site é estático: a conta é feita no navegador).
 */
export type Festa = "halloween" | "natal" | "aniversario";

type DiaDoAno = { mes: number; dia: number };

export const FESTAS: readonly { festa: Festa; de: DiaDoAno; ate: DiaDoAno }[] = [
  { festa: "halloween", de: { mes: 10, dia: 28 }, ate: { mes: 10, dia: 31 } },
  { festa: "natal", de: { mes: 12, dia: 20 }, ate: { mes: 12, dia: 26 } },
  { festa: "aniversario", de: { mes: 5, dia: 5 }, ate: { mes: 5, dia: 5 } },
];

const chave = ({ mes, dia }: DiaDoAno) => mes * 100 + dia;

/** A festa do dia, ou null. Nenhum período atravessa a virada do ano. */
export function festaDoDia(data: Date = new Date()): Festa | null {
  const hoje = chave({ mes: data.getMonth() + 1, dia: data.getDate() });
  return FESTAS.find((f) => hoje >= chave(f.de) && hoje <= chave(f.ate))?.festa ?? null;
}

/**
 * Pré-visualização pela URL: /?festa=natal, /?festa=halloween, /?festa=aniversario,
 * ou /?festa=nenhuma para ver a mesa sem decoração. undefined = sem pedido na URL.
 */
export function festaDaUrl(busca: string): Festa | null | undefined {
  const pedido = new URLSearchParams(busca).get("festa");
  if (pedido === null) return undefined;
  if (pedido === "nenhuma") return null;
  return FESTAS.some((f) => f.festa === pedido) ? (pedido as Festa) : undefined;
}
