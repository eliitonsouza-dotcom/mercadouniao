# Site — Marco Antônio, Corretor de Imóveis (Sinop – MT)

Landing page de captação para o Minha Casa Minha Vida. HTML, CSS e JavaScript puros,
sem build e sem dependências. É só subir a pasta em qualquer hospedagem estática.

```
marco-antonio/
├── index.html     página inteira (estrutura, estilo e scripts)
├── dados.js       ← O ÚNICO ARQUIVO QUE VOCÊ PRECISA EDITAR
└── img/
    ├── marco-hero.jpg     retrato do topo
    ├── marco-sobre.jpg    retrato da seção "Quem sou"
    ├── logo-ma.png        monograma MA (fundo transparente)
    ├── logo-completo.jpg  logomarca completa
    └── favicon.png
```

## ⚠️ Antes de publicar

Abra `dados.js` e troque o número do WhatsApp:

```js
whatsapp: '5566000000000',   // 55 + DDD + número, só dígitos
```

Enquanto isso não for feito, todos os botões do site levam a um número inválido.

## O que dá para editar em `dados.js`

| O que | Como funciona |
|---|---|
| `CONFIG` | WhatsApp, Instagram, e-mail, nome, CRECI, cidade |
| `NUMEROS` | Contadores animados da seção "Quem sou". Lista vazia = mostra os selos de confiança. **Só preencha com números verdadeiros.** |
| `DEPOIMENTOS` | Lista vazia = a seção não aparece. Use apenas depoimentos reais e autorizados. |
| `EMPREENDIMENTOS` | Lista vazia = a seção some do site e do menu. |
| `MCMV` | Faixas de renda, tabela de juros, subsídios e tetos usados pelo simulador. |

As seções de depoimentos e de imóveis começam escondidas de propósito: nada é inventado.
Elas aparecem sozinhas assim que você preencher as listas.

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
