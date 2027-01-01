# Site — Marco Antônio, Corretor de Imóveis (Sinop – MT)

Landing page de captação para o Minha Casa Minha Vida. HTML, CSS e JavaScript puros,
sem build e sem dependências. É só subir a pasta em qualquer hospedagem estática.

```
marco-antonio/
├── index.html     página inteira (estrutura, estilo e scripts)
├── dados.js       ← O ÚNICO ARQUIVO QUE VOCÊ PRECISA EDITAR
├── img/
│   ├── marco-hero.jpg     retrato do topo
│   ├── marco-sobre.jpg    retrato da seção "Quem sou"
│   ├── marco-rosto.jpg    rosto pequeno do cabeçalho fixo
│   ├── logo-ma.png        monograma MA (fundo transparente)
│   ├── logo-completo.jpg  logomarca completa
│   ├── favicon.png
│   └── entregas/          mural de fotos das entregas (e01.jpg … e16.jpg)
└── video/
    ├── v1.mp4 … v5.mp4    vídeos das entregas
    └── v1.jpg … v5.jpg    a capa de cada vídeo (o que aparece antes do play)
```

## Ordem das seções

A sequência copia a do site que serviu de referência:

1. Topo (hero) — cabeçalho fixo com o "Simular grátis" sempre à mão
2. Faixa de renda — o visitante arrasta e já vê o subsídio possível
3. Quem sou eu — em primeira pessoa, ao lado da foto, com "Meus números"
4. O que é possível com a sua renda — o simulador completo
5. Minha Casa Minha Vida direto ao ponto
6. Imóveis *(escondida até `EMPREENDIMENTOS` ter algo)*
7. **Clientes — vídeos e mural de fotos das entregas**
8. Quem vai estar com você
9. Dúvidas
10. Fecho

## O que dá para editar em `dados.js`

| O que | Como funciona |
|---|---|
| `CONFIG` | WhatsApp, Instagram, e-mail, nome, CRECI, cidade |
| `NUMEROS` | Contadores animados da seção "Quem sou". Lista vazia = mostra os selos de confiança. **Só preencha com números verdadeiros.** |
| `DEPOIMENTOS` | Lista vazia = a seção não aparece. Use apenas depoimentos reais e autorizados. |
| `EMPREENDIMENTOS` | Lista vazia = a seção some do site e do menu. |
| `MCMV` | Faixas de renda, tabela de juros, subsídios e tetos usados pelo simulador. |

| `VIDEOS` | Os vídeos da seção "Clientes", com a capa e a legenda de cada um. |
| `FOTOS` | O mural que corre sozinho. É só a lista de arquivos. |

## Tema claro e escuro

O site abre **claro, com os detalhes em laranja**. O botão de lua no cabeçalho
troca para o tema escuro (terracota e dourado), e a escolha fica salva no
navegador de quem visitou.

Quem mexer no CSS precisa saber de uma regra só: as cores que mudam de tema
vivem em variáveis no topo do arquivo — `:root` é o tema claro e
`html[data-tema="escuro"]` é o escuro. Cor nova que precise acompanhar o tema
vai como variável nos dois blocos, nunca cravada no meio do CSS.

## Os imóveis

Os três cards já estão no ar com o nome e a foto. Falta o Marco completar,
em `EMPREENDIMENTOS`, o que só ele sabe:

| Campo | Para que serve |
|---|---|
| `preco` | Valor em número (ex.: `239000`). Com `0` o card mostra "Consulte". |
| `quartos` | Número de dormitórios |
| `area` | Área em m² (vira uma etiqueta "XX m²") |
| `obra` | "Lançamento", "Em obras", "Pronto para morar"… |
| `bairro` | Bairro ou nome do loteamento |
| `entrada` | A linha pequena embaixo do preço |

**Confira a foto do Paiaguás.** Como a imagem do prédio veio sem identificação,
ela foi atribuída ao Paiaguás por eliminação — as outras duas estavam nomeadas.

A seção de imóveis começa escondida de propósito: nada é inventado. Ela aparece
sozinha assim que você preencher a lista. O mesmo vale para os depoimentos escritos,
que entram abaixo do mural se você cadastrar algum.

## Trocar ou acrescentar vídeos e fotos

**Foto nova no mural:** salve em `img/entregas/` e acrescente o caminho na lista `FOTOS`
do `dados.js`. O ideal é ficar em pé, na proporção 3 por 4 (ex.: 640 × 853).

**Vídeo novo:** o site espera arquivos leves, senão demora a abrir no celular.
Com o `ffmpeg` instalado, este comando prepara o vídeo e a capa de uma vez:

```bash
ffmpeg -i original.mp4 -vf "scale=432:-2" -c:v libx264 -crf 31 -preset slow \
       -movflags +faststart -c:a aac -b:a 56k -ac 1 video/v6.mp4
ffmpeg -ss 2 -i video/v6.mp4 -frames:v 1 video/v6.jpg
```

Depois é só acrescentar a entrada em `VIDEOS`:

```js
{ src: 'video/v6.mp4', poster: 'video/v6.jpg', cap: 'Sua legenda aqui' }
```

Os vídeos **só são baixados quando alguém toca no play** — a página abre leve
mesmo com muitos deles.

## ⚠️ Direito de imagem

As fotos e os vídeos mostram clientes de verdade, alguns com crianças. Ter publicado
no Instagram não é a mesma coisa que publicar num site comercial. Antes de divulgar,
peça a autorização de uso de imagem de cada família — de preferência por escrito,
nem que seja uma mensagem no WhatsApp guardada. Se alguém pedir para sair, é só
tirar a linha correspondente em `VIDEOS` ou `FOTOS` e subir de novo.

## Simulador

Estima, a partir da renda:

- a faixa do programa e a taxa de juros aplicável (cotista ou não cotista do FGTS);
- o subsídio federal e o SER Família Habitação (MT);
- o quanto é financiável com 30% da renda na parcela, 360 meses, tabela SAC;
- a primeira parcela e o teto de valor do imóvel.

**É estimativa, não proposta.** O aviso fica visível abaixo do resultado. Confira a tabela de
juros e os subsídios em `MCMV` sempre que o programa mudar, e atualize o campo `conferido`.

A data em `MCMV.virada` troca automaticamente a tabela de juros a partir daquele dia.

## Medição (opcional)

Preencha `metaPixel` e/ou `googleAnalytics` em `dados.js`. Enquanto estiverem vazios, nenhum
script de rastreamento carrega. Quando preenchidos, aparece um aviso de cookies e o
carregamento só acontece se a pessoa aceitar. Cliques em botões de WhatsApp disparam
evento de lead com a origem (topo, hero, simulador, rodapé etc).

Links de WhatsApp aceitam `?utm_campaign=` na URL do site — o nome da campanha vai junto
na mensagem, o que ajuda a saber de qual anúncio veio o contato.

## Publicar

Qualquer hospedagem de site estático serve. Como é tudo arquivo solto, basta enviar a pasta.

Para testar na sua máquina:

```bash
cd marco-antonio
python3 -m http.server 8000
# abra http://localhost:8000
```

Site no ar: <https://corretormarcoantonio.vercel.app>

```
```

## Acessibilidade e desempenho

- Respeita `prefers-reduced-motion`: quem desliga animações no sistema vê a página parada.
- Sem bibliotecas externas; só as fontes do Google Fonts.
- Imagens já otimizadas (a pasta `img/` inteira tem menos de 600 KB).
- Dados estruturados `schema.org/RealEstateAgent` para busca local.
