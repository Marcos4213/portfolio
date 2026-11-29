/**
 * SCHEMA — fonte de verdade de uma demo.
 *
 * Cada arquivo em nichos/<slug>.js exporta default com 3 variants.
 * build.mjs gera <slug>/<n>/index.html para cada uma.
 *
 * REGRAS DE OURO
 * 1. Texto 100% pt-BR, tom de dono de negócio real (não agência, não tech).
 * 2. NEGÓCIO FICTÍCIO mas verossímil: nome, bairro, endereço, telefone,
 *    horário, preços e equipe plausíveis pra São Paulo/ABC.
 * 3. WhatsApp fictício no formato "55119" + 7 dígitos (ex: 5511911000001).
 *    NUNCA usar 5511913221587 (é o do Marcos) nem 5511913221587.
 * 4. Cada variant tem posicionamento e PALETA DIFERENTES — as 3 precisam
 *    parecer 3 negócios distintos, não 3 cores do mesmo.
 * 5. Nada de placeholder ("Lorem", "XXX", "TODO").
 * 6. Preços em R$ com vírgula (R$ 89,90) e prazos realistas.
 */

export default {
  slug: 'petshop',            // pasta gerada
  label: 'Pet Shop',          // rótulo no hub
  icone: '🦴',                // emoji pro hub
  nichoFoco: 'fotos, serviços e agendamento',   // o que a demo precisa provar

  variants: [
    {
      slug: '1',              // vira petshop/1/
      posicionamento: 'premium',
      nome: 'Bicho & Cia',
      nomeCurto: 'Bicho & Cia',
      bairro: 'Vila Aurora',
      cidade: 'São Paulo',
      fundado: 2014,
      tagline: 'Hotel e spa para quem trata o pet como família',
      // ---- HERO ----
      hero: {
        eyebrow: 'Vila Aurora · Aberto até 20h',
        titulo: 'Seu pet <em>dorme bem</em> e volta cheirando bem.',
        sub: 'Banho com hidratação, tosa na tesoura e hotel com câmera ao vivo. Você acompanha pelo celular.',
        ctaPrimario: 'Agendar banho',
        ctaSecundario: 'Ver preços',
        stats: [
          { valor: '2.400', label: 'pets atendidos' },
          { valor: '4,9', label: 'no Google' },
          { valor: '15min', label: 'pra confirmar' },
        ],
      },
      // ---- SERVIÇOS / PRODUTOS (o coração da demo) ----
      // Use `servicos` para agendamento, `produtos` para vitrine,
      // `catalogo` para pedido de cotação. Preencha o que fizer sentido.
      servicos: [
        { nome: 'Banho e tosa', desc: 'Tosa na tesoura, secagem morna e finalização.', preco: 'R$ 89', meta: '1h30' },
        { nome: 'Hidratação', desc: 'Reposição de brilho pra pelagem seca.', preco: 'R$ 120', meta: '45min' },
        { nome: 'Hotel com câmera', desc: 'Diária com webcam ao vivo e relatório diário.', preco: 'R$ 150', meta: 'por dia' },
      ],
      // ---- GALERIA (seeds de imagem — use descritores reais, em inglês) ----
      galeria: [
        { seed: 'golden-retriever-grooming-spa', alt: 'Golden recebendo banho com hidratação' },
        { seed: 'pet-hotel-suite-cameras', alt: 'Suíte do hotel pet com cama e câmera' },
        { seed: 'cat-grooming-table-brushed', alt: 'Gato na mesa de tosa após escovação' },
      ],
      // ---- PROVA SOCIAL ----
      depoimentos: [
        { nome: 'Renata Salles', papel: 'tutora da Nina (poodle)', nota: 5, texto: 'Mando a Nina toda terça e chega um vídeo. Nunca mais perdi a tosa dela.' },
      ],
      // ---- PACOTES opcionais (deixar [] se não usar) ----
      pacotes: [],
      faq: [
        { q: 'Preciso agendar com antecedência?', a: 'Sugestão de 1 dia. Temos encaixe no mesmo dia quando a agenda permite.' },
        { q: 'Vocês atendem cães de porte grande?', a: 'Sim, acima de 30kg temos sala separada e equipe específica.' },
      ],
      contato: {
        whatsapp: '5511911000001',          // FICTÍCIO
        telefone: '(11) 4000-0001',
        endereco: 'Rua das Acácias, 210 — Vila Aurora, São Paulo/SP',
        horario: 'Seg a sáb, 8h às 20h · Dom, 9h às 14h',
        instagram: '@bichoeCiashow',
        maps: 'https://maps.google.com/?q=Vila+Aurora+Sao+Paulo',
      },
      // ---- SEO ----
      seo: {
        title: 'Bicho & Cia — Banho, tosa e hotel pet em Vila Aurora',
        description: 'Banho e tosa com hidratação, hotel com câmera ao vivo e agendamento pelo WhatsApp em Vila Aurora, São Paulo.',
      },
      // ---- PALETA (uma por variant) ----
      tema: {
        accent: '#0E9F6E', accentDark: '#0B7A55',
        glow: 'rgba(14,159,110,.28)', glow2: 'rgba(64,110,255,.20)',
        grad: '#12d68a,#7CF5C4 60%,#FFD166',
        fonte: 'Sora',
      },
    },

    // ... variants 2 e 3 seguem o MESMO formato, com posicionamento,
    // nome, tema (cores) e tom DIFERENTES.
  ],
};
