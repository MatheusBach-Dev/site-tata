import { loja } from "@/data/loja";

const diasDaSemana = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

/** A loja está aberta neste momento? Sempre no horário de Contagem, seja qual for o fuso do aparelho. */
export function lojaAberta(agora: Date = new Date()): boolean {
  const partes = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Sao_Paulo",
    weekday: "short",
    hour: "numeric",
    minute: "numeric",
    hourCycle: "h23",
  }).formatToParts(agora);
  const pegar = (tipo: string) => partes.find((p) => p.type === tipo)?.value ?? "";

  const faixa = loja.horarios.abertura[diasDaSemana.indexOf(pegar("weekday"))];
  if (!faixa) return false;
  const hora = Number(pegar("hour")) + Number(pegar("minute")) / 60;
  return hora >= faixa[0] && hora < faixa[1];
}
