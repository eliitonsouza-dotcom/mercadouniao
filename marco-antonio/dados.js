/* ============================================================
   DADOS DO SITE — Marco Antônio, Corretor de Imóveis
   ------------------------------------------------------------
   Este é o único arquivo que precisa ser editado no dia a dia.
   Troque os valores, salve e publique. Nada de mexer no HTML.
   ============================================================ */

const CONFIG = {
  // ---- Contato -------------------------------------------------
  // Formato: 55 + DDD + número, só dígitos. Ex.: 5566999887766
  whatsapp: '5566000000000',          // << TROCAR PELO NÚMERO REAL
  instagram: 'soumarcoantoniocorretor',
  email: '',                           // opcional, ex.: 'marco@exemplo.com.br'

  // ---- Identificação -------------------------------------------
  nome: 'Marco Antônio',
  creci: '19644',
  cidade: 'Sinop',
  uf: 'MT',
  regiao: 'Sinop – MT e região',
  site: 'https://marcoantoniocorretor.com.br',  // usado nas meta tags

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
const NUMEROS = [];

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
const EMPREENDIMENTOS = [];

/* ============================================================
   REGRAS DO MINHA CASA MINHA VIDA
   Confira periodicamente — mudam por portaria.
   ============================================================ */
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
