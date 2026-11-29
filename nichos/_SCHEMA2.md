# SCHEMA v2 — arquétipos de página

Cada variant agora tem um `arquetipo` que define a **estrutura da página**.
Os 4 arquétipos são páginas realmente diferentes, não variações de cor.

```
'loja'      → e-commerce: banner, categorias, filtro, sacola → WhatsApp
'agenda'    → calendário de 14 dias + horários → agendamento no WhatsApp
'orcamento' → configurador em 3 passos + gráfico de faixas → orçamento no WhatsApp
'servicos'  → tabela de preços, combos, equipe, antes/depois
```

## Regras que NÃO mudaram
1. pt-BR, voz de dono de negócio (não agência).
2. Negócio fictício verossímil (São Paulo/ABC), preços e prazos realistas.
3. WhatsApp fictício `55119` + 8 dígitos (13 dígitos no total). Ex.: `5511987654321`.
   NUNCA `5511913221587` nem `5511913221587`.
4. Paleta e posicionamento diferentes entre as 3 do mesmo nicho.
5. Zero placeholder (Lorem, XXX, TODO).
6. Preços `R$ 89,90` (vírgula).

## Campos que já existem (mantenha)
`slug, posicionamento, nome, nomeCurto, bairro, cidade, fundado, tagline, hero{...},
galeria[], depoimentos[], pacotes[], faq[], contato{...}, seo{...}, tema{...}`

## Campos novos (adicione conforme o arquétipo)

### Sempre
```js
arquetipo: 'loja' | 'agenda' | 'orcamento' | 'servicos',
```

### Se `arquetipo: 'loja'` → adicione `loja`
```js
loja: {
  banner: {
    selo: 'Coleção verão',            // etiqueta curta
    titulo: 'Lente pronta em 1 hora', // chamada do banner
    sub: 'Armações selecionadas...',  // 1 linha
    cta: 'Ver coleção',
  },
  beneficios: [                        // exatamente 3
    { icone: '🚚', titulo: 'Entrega em 24h', desc: 'Motoboy no mesmo dia na zona sul.' },
  ],
  categorias: [                        // 4 a 6
    { id: 'grau', nome: 'Grau', icone: '👓', qtd: 42 },
  ],
  produtos: [                          // 8 a 10
    {
      nome: 'Armação Aurora oval',
      cat: 'grau',                     // deve existir em categorias[].id
      preco: 'R$ 389',                 // preço final
      de: 'R$ 520',                    // preço antigo (opcional)
      desc: 'Acetato italiano, haste flexível.', // 1 linha curta
      badge: 'Novo',                   // opcional: Novo | -25% | Mais vendido
      imagem: 'eyeglasses-oval-acetate', // seed descritivo em inglês
    },
  ],
  colecao: {                           // faixa de destaque no meio da página
    titulo: 'Kit 2 óculos',
    sub: 'Grau + sol com 20% off.',
    cta: 'Montar meu kit',
    imagem: 'sunglasses-collection-flatlay',
  },
}
```

### Se `arquetipo: 'agenda'` → adicione `agenda`
```js
agenda: {
  servicos: [                          // 4 a 6, com duração
    { nome: 'Banho e tosa', dur: '1h30', preco: 'R$ 89' },
  ],
  profissionais: [                     // 3 a 4
    { nome: 'Bruna', func: 'Tosadora', dias: 'Ter a sáb' },
  ],
  horarios: ['09:00','09:30','10:00','10:30','11:00','14:00','14:30','15:00','16:00','17:00'],
  politica: [                          // 3 regras curtas
    'Atraso acima de 15 min remarca para o próximo horário.',
  ],
}
```

### Se `arquetipo: 'orcamento'` → adicione `orcamento`
```js
orcamento: {
  etapas: [                            // exatamente 3
    {
      titulo: 'O que você precisa',
      ajuda: 'Escolha o produto principal.',
      opcoes: [
        { label: 'Cartão de visita', desc: 'Couché 300g, 4x4', fator: 1 },      // fator: multiplicador de preço
        { label: 'Folder A4', desc: 'Dobrado, couché 150g', fator: 1.8 },
      ],
    },
    {
      titulo: 'Quantidade',
      ajuda: 'Quanto maior a tiragem, menor o unitário.',
      opcoes: [
        { label: '1.000', desc: 'R$ 0,28/un', fator: 1 },
        { label: '5.000', desc: 'R$ 0,19/un', fator: 3.2 },
      ],
    },
    {
      titulo: 'Acabamento',
      ajuda: 'Escolha um.',
      opcoes: [
        { label: 'Fosco', desc: 'Padrão', fator: 1 },
        { label: 'Verniz localizado', desc: 'Brilho no logo', fator: 1.25 },
      ],
    },
  ],
  base: 280,                           // preço base em R$ (número, sem formatação)
  faixas: [                            // 4 faixas para o gráfico de barras
    { qtd: '500', preco: 190, prazo: '3 dias' },
    { qtd: '1.000', preco: 280, prazo: '3 dias' },
    { qtd: '5.000', preco: 890, prazo: '5 dias' },
    { qtd: '10.000', preco: 1490, prazo: '7 dias' },
  ],
  diferenciais: [                      // 3 a 4
    'Prova de cor física antes de rodar.',
  ],
  portifolio: [                        // 4 itens do portfólio
    { titulo: 'Cartão Pilar', desc: 'Hot stamping dourado', imagem: 'gold-foil-business-card' },
  ],
}
```

### Se `arquetipo: 'servicos'` → adicione `servicosPagina`
(usar nome diferente porque `servicos` já existe como lista simples)
```js
servicosPagina: {
  tabela: [                            // 6 a 8 linhas de preço
    { nome: 'Corte feminino', desc: 'Lavagem + corte + escova', preco: 'R$ 120', dur: '1h' },
  ],
  combos: [                            // 2 a 3
    { nome: 'Dia da noiva', preco: 'R$ 1.490', itens: ['Corte', 'Coloração', 'Maquiagem'] },
  ],
  equipe: [                            // 3 a 4
    { nome: 'Amora Lima', func: 'Cabeleireira', esp: 'Coloração e mechas', dias: 'Ter a sáb' },
  ],
  antesDepois: [                       // 3 pares
    { titulo: 'Mechas iluminadas', antes: 'hair-before-brunette', depois: 'hair-after-blonde-highlights' },
  ],
}
```

## O que o build faz com isso
- `loja`: hero-banner, barra de categorias, grid filtrável, sacola que monta o pedido e abre o WhatsApp com os itens.
- `agenda`: calendário de 14 dias, grade de horários, resumo e WhatsApp com serviço+data+hora.
- `orcamento`: configurador de 3 passos com preço ao vivo, gráfico das faixas, portfólio e WhatsApp com o resumo.
- `servicos`: tabela de preços, combos, equipe, antes/depois.

## Importante
- NÃO remova `galeria`, `depoimentos`, `faq`, `contato`, `tema`, `seo`, `hero`.
- O arquétipo NÃO substitui a galeria: ela continua sendo usada nas seções de prova.
- Mantenha `hero.titulo` curto (máx 8 palavras) e `hero.sub` em 1–2 linhas.
