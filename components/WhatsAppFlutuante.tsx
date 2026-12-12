"use client";

// Botão verde fixo no canto da tela. Ao clicar, abre um chatzinho no estilo do WhatsApp:
// a Tatá dá oi, a pessoa toca em "Iniciar conversa" e escolhe o assunto.
// Cada assunto abre o WhatsApp com a mensagem já escrita (textos em lib/whatsapp.ts).

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { loja } from "@/data/loja";
import { lojaAberta } from "@/lib/horario";
import { linkWhatsApp, mensagens } from "@/lib/whatsapp";
import { Logo } from "./Logo";
import { IconWhatsApp, IconX } from "./icons";
import styles from "./WhatsAppFlutuante.module.css";

// Assuntos do chat. Todos abrem o WhatsApp (é o botão do WhatsApp, a pessoa espera isso).
// O que o site já resolve sozinho (cardápio, pontos de revenda) fica fora daqui.
// Revendedor fica: a conversa com quem quer revender acontece mesmo é no WhatsApp.
// Para mudar, trocar ou tirar um assunto, é só mexer aqui.
const assuntos = [
  { emoji: "🍦", texto: "Fazer um pedido", mensagem: mensagens.pedido },
  { emoji: "🧊", texto: "Quero ser revendedor", mensagem: mensagens.revendedor },
  { emoji: "💬", texto: "Falar com a Tatá", mensagem: mensagens.conversar },
];

type Etapa = "oi" | "digitando" | "assuntos";

export function WhatsAppFlutuante() {
  const [aberto, setAberto] = useState(false);
  const [etapa, setEtapa] = useState<Etapa>("oi");
  const gatilho = useRef<HTMLButtonElement>(null);
  const idPainel = useId();

  const fechar = useCallback(() => {
    setAberto(false);
    gatilho.current?.focus();
  }, []);
  const iniciar = useCallback(() => setEtapa("digitando"), []);
  const digitou = useCallback(() => setEtapa("assuntos"), []);

  return (
    <>
      {aberto && (
        <Painel
          id={idPainel}
          etapa={etapa}
          onIniciar={iniciar}
          onDigitou={digitou}
          onFechar={fechar}
        />
      )}
      <button
        ref={gatilho}
        type="button"
        className={styles.botao}
        onClick={() => setAberto((a) => !a)}
        aria-expanded={aberto}
        aria-controls={aberto ? idPainel : undefined}
        aria-label={aberto ? "Fechar conversa com a Tatá" : "Conversar com a Tatá pelo WhatsApp"}
      >
        <span className={styles.icone}>
          <IconWhatsApp size={26} />
        </span>
        <span className={styles.texto}>
          <small>Fale com a Tatá</small>
          Peça pelo WhatsApp
        </span>
      </button>
    </>
  );
}

function Painel({
  id,
  etapa,
  onIniciar,
  onDigitou,
  onFechar,
}: {
  id: string;
  etapa: Etapa;
  onIniciar: () => void;
  onDigitou: () => void;
  onFechar: () => void;
}) {
  // Só roda no navegador (o painel nunca vem pronto do servidor), então a hora é a de agora.
  const [online] = useState(() => lojaAberta());
  const painel = useRef<HTMLDivElement>(null);
  const conversa = useRef<HTMLDivElement>(null);

  // Ao abrir: foco no painel (leitor de tela lê o oi) e Esc fecha.
  useEffect(() => {
    painel.current?.focus();
    function aoApertarTecla(e: KeyboardEvent) {
      if (e.key === "Escape") onFechar();
    }
    window.addEventListener("keydown", aoApertarTecla);
    return () => window.removeEventListener("keydown", aoApertarTecla);
  }, [onFechar]);

  // "Digitando…" por um instante antes de mostrar os assuntos.
  useEffect(() => {
    if (etapa !== "digitando") return;
    const semAnimacao = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const t = window.setTimeout(onDigitou, semAnimacao ? 0 : 900);
    return () => window.clearTimeout(t);
  }, [etapa, onDigitou]);

  // Mensagem nova aparece: rola a conversa até o fim. Quando os assuntos chegam depois do
  // "Iniciar conversa", o foco vai para o primeiro assunto (quem usa teclado não se perde).
  useEffect(() => {
    const el = conversa.current;
    if (!el) return;
    el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
    if (etapa === "assuntos" && document.activeElement === painel.current) {
      el.querySelector("a")?.focus({ preventScroll: true });
    }
  }, [etapa]);

  return (
    <div
      ref={painel}
      id={id}
      className={styles.painel}
      role="dialog"
      aria-label={`Conversa com ${loja.nome}`}
      tabIndex={-1}
    >
      <div className={styles.topo}>
        <Logo size={46} />
        <div className={styles.quem}>
          <strong>{loja.nome}</strong>
          <span className={online ? styles.online : styles.offline}>
            {online ? "Online agora" : "Fora do horário de atendimento"}
          </span>
        </div>
        <button type="button" className={styles.fechar} onClick={onFechar} aria-label="Fechar">
          <IconX size={18} />
        </button>
      </div>

      <div ref={conversa} className={styles.conversa} aria-live="polite">
        <p className={styles.balao}>
          Oi! 👋
          <br />
          Aqui é a Tatá. Que bom te ver por aqui! Como posso adoçar o seu dia?
        </p>

        {etapa === "oi" && (
          <button
            type="button"
            className={styles.iniciar}
            onClick={() => {
              painel.current?.focus();
              onIniciar();
            }}
          >
            Iniciar conversa
          </button>
        )}

        {etapa === "digitando" && (
          <p className={`${styles.balao} ${styles.digitando}`} aria-label="Tatá está digitando">
            <span />
            <span />
            <span />
          </p>
        )}

        {etapa === "assuntos" && (
          <>
            <p className={styles.balao}>Oba! Sobre o que você quer falar?</p>
            <ul className={styles.assuntos}>
              {assuntos.map((a) => (
                <li key={a.texto}>
                  <a href={linkWhatsApp(a.mensagem)} target="_blank" rel="noopener noreferrer">
                    <span aria-hidden="true">{a.emoji}</span>
                    {a.texto}
                  </a>
                </li>
              ))}
            </ul>
            <p className={styles.dica}>O WhatsApp abre com a mensagem pronta. É só enviar.</p>
          </>
        )}
      </div>
    </div>
  );
}
