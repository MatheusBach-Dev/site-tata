// Pontos de revenda: comércios que têm o freezer da Tatá.
// Lista enviada pela Tatá em 21/11/2026 (15 pontos).
//
// Para adicionar um ponto novo, copie uma linha e troque: nome, tipo, endereço, bairro, cidade, estado,
// lat e lng. O "Como chegar" usa o ENDEREÇO escrito (o Google acha a porta certa); a lat/lng só
// serve para pôr o pino no mapa.
//
// Como pegar a lat e a lng no Google Maps do computador:
// 1. Procure o lugar no Google Maps.
// 2. Clique com o botão DIREITO em cima do lugar.
// 3. A primeira linha do menu são as coordenadas, ex.: -19.9312, -44.0536 → clique para copiar.
// 4. O primeiro número é a lat e o segundo é a lng.
// O `npm test` avisa se alguma coordenada estiver fora do Brasil (número trocado ou digitado errado).
//
// Posição dos pinos: tirada do OpenStreetMap. Onde está "(pela rua)", o pino fica na rua certa, mas
// não exatamente na porta, porque o mapa não tem o número das casas desses bairros. Se quiser o pino
// na porta, troque pela lat/lng do Google Maps como explicado acima.

export type TipoPonto =
  | "restaurante"
  | "lanchonete"
  | "supermercado"
  | "sacolao"
  | "acougue"
  | "farmacia"
  | "padaria"
  | "outro";

/** Nome de cada tipo. `plural` é o texto dos filtros da página; a ordem aqui é a ordem dos filtros. */
export const tiposPonto: Record<TipoPonto, { rotulo: string; plural: string }> = {
  restaurante: { rotulo: "Restaurante", plural: "Restaurantes" },
  lanchonete: { rotulo: "Lanchonete", plural: "Lanchonetes" },
  supermercado: { rotulo: "Supermercado", plural: "Supermercados" },
  sacolao: { rotulo: "Sacolão", plural: "Sacolões" },
  acougue: { rotulo: "Açougue e frios", plural: "Açougues e frios" },
  farmacia: { rotulo: "Farmácia", plural: "Farmácias" },
  padaria: { rotulo: "Padaria", plural: "Padarias" },
  outro: { rotulo: "Outro", plural: "Outros" },
};

export type Ponto = {
  /** Identificador único, sem acento nem espaço. Ex.: "drogaria-paulista" */
  id: string;
  /** Nome do estabelecimento */
  nome: string;
  tipo: TipoPonto;
  /** Rua e número */
  endereco: string;
  bairro: string;
  cidade: string;
  /** Sigla do estado: "MG", "SP"… */
  estado: string;
  lat: number;
  lng: number;
};

export const pontos: Ponto[] = [
  // Contagem — Novo Riacho
  { id: "drogaria-paulista", nome: "Drogaria Paulista", tipo: "farmacia", endereco: "Rua Corcovado, 538", bairro: "Novo Riacho", cidade: "Contagem", estado: "MG", lat: -19.9445504, lng: -44.0700817 }, // (pela rua)
  { id: "tropeiro-do-zeze", nome: "Tropeiro do Zezé", tipo: "restaurante", endereco: "Rua Corcovado, 721", bairro: "Novo Riacho", cidade: "Contagem", estado: "MG", lat: -19.9440835, lng: -44.0682537 },
  { id: "restaurante-nosso-lar", nome: "Restaurante Nosso Lar", tipo: "restaurante", endereco: "Rua Rio Poti, 591", bairro: "Novo Riacho", cidade: "Contagem", estado: "MG", lat: -19.9482282, lng: -44.0619883 }, // (pela rua)
  { id: "lanchonete-sales", nome: "Lanchonete Sales (Ponto dos Frios)", tipo: "lanchonete", endereco: "Rua Rio Mantiqueira, 254", bairro: "Novo Riacho", cidade: "Contagem", estado: "MG", lat: -19.9475119, lng: -44.0628321 }, // (pela rua)
  { id: "sacolao-abc-frutos-da-terra", nome: "Sacolão ABC Frutos da Terra", tipo: "sacolao", endereco: "Av. Canta Galo, 120", bairro: "Novo Riacho", cidade: "Contagem", estado: "MG", lat: -19.9461417, lng: -44.0638451 }, // (pela rua)
  { id: "frios-mantiqueira", nome: "Frios Mantiqueira", tipo: "acougue", endereco: "Rua Rio Mantiqueira, 557", bairro: "Novo Riacho", cidade: "Contagem", estado: "MG", lat: -19.9475119, lng: -44.0628321 }, // (pela rua)
  { id: "supermercado-verde-amarelo", nome: "Supermercado Verde Amarelo", tipo: "supermercado", endereco: "Rua Rio Mantiqueira, 569", bairro: "Novo Riacho", cidade: "Contagem", estado: "MG", lat: -19.9475119, lng: -44.0628321 }, // (pela rua)
  { id: "restaurante-cantina-paulista", nome: "Restaurante Cantina Paulista", tipo: "restaurante", endereco: "Av. Colúmbia, 540", bairro: "Novo Riacho", cidade: "Contagem", estado: "MG", lat: -19.9511921, lng: -44.0680043 },
  { id: "churrascaria-carretao-trevo", nome: "Churrascaria Carretão Trevo", tipo: "restaurante", endereco: "Av. Colúmbia, 960", bairro: "Novo Riacho", cidade: "Contagem", estado: "MG", lat: -19.9583778, lng: -44.0651341 },
  // Contagem — outros bairros
  { id: "hiper-sacolao-eldorado", nome: "Hiper Sacolão Eldorado", tipo: "sacolao", endereco: "Rua Damas Ribeiro, 671 – Loja 06", bairro: "Eldorado", cidade: "Contagem", estado: "MG", lat: -19.9324699, lng: -44.0358259 }, // (pela rua)
  { id: "acougue-do-dalmo", nome: "Açougue do Dalmo", tipo: "acougue", endereco: "Rua Acilino Diniz Moreira, 152", bairro: "Fonte Grande", cidade: "Contagem", estado: "MG", lat: -19.9227498, lng: -44.0839978 }, // (pela rua)
  { id: "mauricinho-do-sanduiche", nome: "Mauricinho do Sanduíche", tipo: "lanchonete", endereco: "Av. Prefeito Gil Diniz, 38", bairro: "Arcádia", cidade: "Contagem", estado: "MG", lat: -19.9164408, lng: -44.0834754 }, // (pela rua)
  { id: "supermercado-tradicao", nome: "Supermercado Tradição", tipo: "supermercado", endereco: "Rua José Paulino de Oliveira Leôncio, 42", bairro: "Bernardo Monteiro", cidade: "Contagem", estado: "MG", lat: -19.9316723, lng: -44.0834736 }, // (pela rua)
  // Betim
  { id: "restaurante-e-lanchonete-inspev", nome: "Restaurante e Lanchonete Inspev", tipo: "restaurante", endereco: "Rua Gracyra Resse de Gouvêia, 100", bairro: "Jardim Piemonte", cidade: "Betim", estado: "MG", lat: -19.9551904, lng: -44.0683964 }, // (pela rua)
  // Sarzedo
  { id: "hamburgueria-trem-de-doido", nome: "Hamburgueria Trem de Doido", tipo: "lanchonete", endereco: "Av. João Pinheiro, 107", bairro: "Brasília", cidade: "Sarzedo", estado: "MG", lat: -20.046173, lng: -44.1342388 }, // (pela rua)
];
