// Informações da loja usadas em todo o site.
// Mudou telefone, endereço ou horário? Troque só aqui.

export const loja = {
  nome: "Gostosuras da Tatá",
  slogan: "chup chup gourmet",
  descricaoCurta:
    "Chup chup gourmet feito com carinho em Contagem/MG. Adoçando vidas há 15 anos.",

  // Só números, com 55 (Brasil) + DDD na frente.
  whatsapp: "5531995661997",
  whatsappFormatado: "(31) 99566-1997",

  // Links da loja nos apps de entrega (botões da página de cada sabor e faixa do cardápio).
  // Deixar "" esconde o botão.
  ifoodUrl:
    "https://www.ifood.com.br/delivery/contagem-mg/gostosuras-da-tata-monte-castelo/9048260d-8f48-4e21-8c25-ae15efe9edc4",
  noveNoveFoodUrl: "https://oia.99app.com/dlp9/V9ID6k?area=BR",

  instagram: "@gostosurasda_tata",
  instagramUrl: "https://www.instagram.com/gostosurasda_tata/",

  endereco: {
    rua: "Rua Itambé, 232",
    bairro: "Monte Castelo",
    cidade: "Contagem/MG",
  },

  // Posição do pino da loja no mapa da página Onde Encontrar (Rua Itambé, pelo OpenStreetMap).
  // Fica na rua certa, mas não exatamente na porta. Para pôr na porta: Google Maps → botão direito
  // no lugar → clique nos números para copiar (o 1º é lat, o 2º é lng). O "Como chegar" já usa o endereço.
  coordenadas: { lat: -19.9454193, lng: -44.0701351 },

  horarios: {
    curto: "Seg a Sex 11h às 19h  •  Sábado 11h às 18h",
    semana: "Segunda a sexta: 11h às 19h",
    sabado: "Sábado: 11h às 18h",
    retirada: "Seg a Sex 11h às 19h • Sáb 11h às 18h",
    // Mesmo horário em números, para o chat do WhatsApp mostrar "Online agora" só com a loja aberta.
    // Dia: 0 = domingo, 1 = segunda … 6 = sábado. [abre, fecha] em horas. Dia que não está aqui = fechado.
    abertura: {
      1: [11, 19],
      2: [11, 19],
      3: [11, 19],
      4: [11, 19],
      5: [11, 19],
      6: [11, 18],
    } as Partial<Record<number, readonly [number, number]>>,
  },
} as const;

export const enderecoCompleto = `${loja.endereco.rua} — ${loja.endereco.bairro}, ${loja.endereco.cidade}`;

/** Endereço da loja do jeito que o Google Maps entende: "Rua Itambé, 232 - Monte Castelo, Contagem - MG". */
export const enderecoLojaGoogleMaps = `${loja.endereco.rua} - ${loja.endereco.bairro}, ${loja.endereco.cidade.replace("/", " - ")}`;
