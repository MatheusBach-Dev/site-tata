import { describe, expect, it } from "vitest";
import { lojaAberta } from "./horario";

// Datas em UTC; Contagem é UTC-3 (sem horário de verão).
const em = (iso: string) => new Date(iso);

describe("lojaAberta", () => {
  it("aberta numa quarta às 15h", () => {
    expect(lojaAberta(em("2026-12-09T18:00:00Z"))).toBe(true);
  });
  it("abre às 11h em ponto e fecha às 19h em ponto no dia de semana", () => {
    expect(lojaAberta(em("2026-12-09T14:00:00Z"))).toBe(true); // 11:00
    expect(lojaAberta(em("2026-12-09T13:59:00Z"))).toBe(false); // 10:59
    expect(lojaAberta(em("2026-12-09T22:00:00Z"))).toBe(false); // 19:00
    expect(lojaAberta(em("2026-12-09T21:59:00Z"))).toBe(true); // 18:59
  });
  it("sábado fecha às 18h", () => {
    expect(lojaAberta(em("2026-12-12T20:59:00Z"))).toBe(true); // 17:59
    expect(lojaAberta(em("2026-12-12T21:00:00Z"))).toBe(false); // 18:00
  });
  it("domingo fechada", () => {
    expect(lojaAberta(em("2026-12-13T16:00:00Z"))).toBe(false);
  });
  it("usa o horário de Contagem, não o do aparelho: 01h UTC de quinta ainda é quarta 22h lá", () => {
    expect(lojaAberta(em("2026-12-10T01:00:00Z"))).toBe(false);
  });
});
