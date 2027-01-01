/* ============================================================
   DADOS DO SITE — Marco Antônio, Corretor de Imóveis
   ------------------------------------------------------------
   Este é o único arquivo que precisa ser editado no dia a dia.
   Troque os valores, salve e publique. Nada de mexer no HTML.
   ============================================================ */

const CONFIG = {
  // ---- Contato -------------------------------------------------
  // Formato: 55 + DDD + número, só dígitos. Ex.: 5566999887766
  whatsapp: '5566992487634',
  instagram: 'soumarcoantoniocorretor',
  email: '',                           // opcional, ex.: 'marco@exemplo.com.br'

  // ---- Identificação -------------------------------------------
  nome: 'Marco Antônio',
  creci: '19644',
  cidade: 'Sinop',
  uf: 'MT',
  regiao: 'Sinop – MT e região',
  site: 'https://corretormarcoantonio.vercel.app',  // usado nas meta tags

  // ---- Medição (deixe vazio para não carregar nada) ------------
  metaPixel: '',                       // ID do Meta Pixel
  googleAnalytics: ''                  // G-XXXXXXXXXX
};

/* ============================================================
   NÚMEROS DA SEÇÃO "SOBRE"
   Deixe a lista vazia ([]) para mostrar os selos de confiança
   no lugar. Só preencha com números verdadeiros.
   Ex.: { valor: 120, sufixo: '+', rotulo: 'famílias atendidas' }
   ============================================================ */
const NUMEROS = [
  { valor: 15, prefixo: '+', rotulo: 'anos de experiência como corretor' },
  { valor: 70, prefixo: '+', rotulo: 'sonhos realizados em 2025 e 2026' }
];

/* ============================================================
   DEPOIMENTOS
   A seção some sozinha enquanto a lista estiver vazia.
   Use só depoimentos reais, com autorização de quem falou.
   Ex.: { texto: 'Achei que não ia conseguir...', autor: 'Ana P.',
          detalhe: 'Residencial X — Sinop/MT' }
   ============================================================ */
const DEPOIMENTOS = [];

/* ============================================================
   EMPREENDIMENTOS / IMÓVEIS
   A seção some sozinha enquanto a lista estiver vazia.
   Campos: nome, bairro, tipo ('Casa' | 'Apartamento'),
           quartos, area, preco (número), entrada, obra, destaques[],
           foto (caminho em img/, opcional)
   ============================================================ */
const EMPREENDIMENTOS = [
  {
    nome: 'Residencial Parque Norte',
    bairro: 'Canarinho 3',
    tipo: 'Casa',
    obra: 'Lançamento',
    preco: 0,                       // 0 = o card mostra "Consulte"
    entrada: 'Terrenos de 240 m²',
    foto: 'img/imoveis/parque-norte.jpg'
  },
  {
    nome: 'Residencial Tivoli',
    tipo: 'Casa',
    preco: 0,
    foto: 'img/imoveis/tivoli.jpg'
  },
  {
    nome: 'Residencial Paiaguás',
    tipo: 'Apartamento',
    preco: 0,
    foto: 'img/imoveis/paiaguas.jpg'
  }
];

/* ============================================================
   REGRAS DO MINHA CASA MINHA VIDA
   Confira periodicamente — mudam por portaria.
   ============================================================ */
/* ============================================================
   ENTREGAS — vídeos e fotos reais das entregas de chave.
   Para trocar: jogue o arquivo novo em video/ ou img/entregas/
   e mude a lista aqui. A legenda aparece por cima do vídeo.
   ============================================================ */
const VIDEOS = [
  { src: 'video/v1.mp4', poster: 'video/v1.jpg', cap: 'Entrega da chave, na porta de casa' },
  { src: 'video/v2.mp4', poster: 'video/v2.jpg', cap: 'Conhecendo a casa nova por dentro' },
  { src: 'video/v3.mp4', poster: 'video/v3.jpg', cap: 'Dia de entrega, com a família junto' },
  { src: 'video/v4.mp4', poster: 'video/v4.jpg', cap: 'Mais uma chave entregue em Sinop' },
  { src: 'video/v5.mp4', poster: 'video/v5.jpg', cap: 'Recebendo a casa nova' }
];

/* O mural roda sozinho. Acrescente ou tire arquivos à vontade. */
const FOTOS = Array.from({ length: 16 }, (_, i) => `img/entregas/e${String(i + 1).padStart(2, '0')}.jpg`);

const MCMV = {
  conferido: '31/12/2026',
  virada: '2027-01-04',          // data em que as taxas novas passam a valer

  // Faixas por renda bruta familiar mensal
  faixas: [
    { n: 'Faixa 1', ate: 3200 },
    { n: 'Faixa 2', ate: 5000 },
    { n: 'Faixa 3', ate: 9600 },
    { n: 'Faixa 4', ate: 13000 }
  ],

  // [renda até, juros cotista FGTS %, juros não-cotista %]
  jurosAntes: [
    [2160, 4.25, 4.75], [2850, 4.5, 5], [3200, 4.75, 5.25], [3500, 5, 5.5],
    [4000, 5.5, 6], [5000, 6.5, 7], [9600, 7.66, 8.16], [13000, 10, 10]
  ],
  jurosDepois: [
    [2160, 4.25, 4.75], [2850, 4.5, 5], [3200, 4.75, 5.25], [3500, 5, 5.5],
    [4000, 5.5, 6], [5000, 6.5, 7], [7600, 7, 7.5], [9600, 7.66, 8.16],
    [11600, 9, 9], [13000, 10, 10]
  ],

  // Subsídio federal (desconto da União)
  federal: 55000,
  federalAte: 5000,               // renda máxima que alcança o subsídio federal
  // Escala aproximada do subsídio federal: [renda, desconto]. O simulador interpola
  // entre os pontos. Ajuste com a tabela vigente sempre que ela mudar.
  federalEscala: [[2640, 55000], [3200, 45000], [4000, 28000], [5000, 12000]],

  // Teto de valor do imóvel por renda: [renda até, valor máximo do imóvel]
  teto: [[3200, 264000], [5000, 264000], [9600, 350000], [13000, 500000]],

  // SER Família Habitação / Entrada Facilitada — Governo de Mato Grosso
  // municípios acima de 30 mil habitantes (Sinop se enquadra)
  estado: [[3200, 25000], [5000, 20000], [9600, 10000], [13000, 8000]],

  prazoMeses: 360,                // 30 anos
  comprometimento: 0.30           // parcela máxima sobre a renda bruta
};
