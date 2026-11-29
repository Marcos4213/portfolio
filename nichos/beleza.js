export default {
  slug: 'beleza',
  label: 'Salão & Estética',
  icone: '✂️',
  nichoFoco: 'cabelo, estética e agendamento',

  variants: [
    // ============================================================
    // 1 — SALÃO FEMININO PREMIUM · COLORAÇÃO E MECHAS · ROSÉ + NUDE
    // ============================================================
    {
      slug: '1',
      posicionamento: 'premium',
      arquetipo: 'servicos',
      nome: 'Lumiê Atelier de Cor',
      thumb: 'img/hero-800.webp',
      nomeCurto: 'Amora',
      bairro: 'Vila Nova Conceição',
      cidade: 'São Paulo',
      fundado: 2016,
      tagline: 'Loiros e correção de cor com avaliação de fio e valor fechado antes da química',
      hero: {
        eyebrow: 'Vila Nova Conceição · Agenda aberta para esta semana',
        titulo: 'O loiro que você quer <em>sem</em> levar o cabelo junto.',
        sub: 'Somos especialistas em coloração e mechas. Avaliação de fio, teste de mecha e orçamento fechado antes de qualquer química — sem surpresa na conta.',
        ctaPrimario: 'Agendar avaliação',
        ctaSecundario: 'Ver serviços e preços',
        stats: [
          { valor: '9', label: 'anos de casa' },
          { valor: '4,9', label: 'no Google' },
          { valor: '1.800', label: 'loiros por ano' },
        ],
      },
      servicos: [
        { nome: 'Corte + escova', desc: 'Corte com visagismo, lavatório com massagem e escova finalizada.', preco: 'R$ 190', meta: '1h15' },
        { nome: 'Coloração de raiz', desc: 'Cobertura de brancos e correção de tom com produto profissional.', preco: 'R$ 320', meta: '2h' },
        { nome: 'Mechas / balayage', desc: 'Mechas abertas à mão, iluminado no tom da sua pele. Inclui matização.', preco: 'R$ 780', meta: '3h30' },
        { nome: 'Reconstrução (Olaplex)', desc: 'Pra fio que passou por química e está elástico. Fazemos em 2 sessões.', preco: 'R$ 240', meta: '1h' },
        { nome: 'Botox capilar', desc: 'Redução de volume e brilho de espelho, com resultado de 8 a 12 semanas.', preco: 'R$ 280', meta: '1h30' },
        { nome: 'Maquiagem + penteado', desc: 'Prova inclusa pra noiva e madrinha. Atendemos no salão ou no local.', preco: 'R$ 690', meta: '2h' },
      ],
      servicosPagina: {
        tabela: [
          { nome: 'Corte feminino', desc: 'Lavagem, corte com visagismo e escova', preco: 'R$ 150', dur: '1h15' },
          { nome: 'Escova modelada', desc: 'Lavagem, finalização com escova e prancha leve', preco: 'R$ 95', dur: '50min' },
          { nome: 'Coloração de raiz', desc: 'Retoque de raiz até 3 cm, com matização', preco: 'R$ 320', dur: '2h' },
          { nome: 'Mechas iluminadas', desc: 'Mechas abertas à mão, tonalizante e escova', preco: 'R$ 780', dur: '3h30' },
          { nome: 'Mechas curtas / topo', desc: 'Iluminado só na moldura do rosto', preco: 'R$ 420', dur: '2h30' },
          { nome: 'Hidratação profunda', desc: 'Máscara com calor e massagem no couro', preco: 'R$ 190', dur: '50min' },
          { nome: 'Botox capilar', desc: 'Alinhamento e brilho por 8 a 12 semanas', preco: 'R$ 280', dur: '1h30' },
          { nome: 'Maquiagem social', desc: 'Pele, olho e boca com produto de longa duração', preco: 'R$ 350', dur: '1h' },
        ],
        combos: [
          {
            nome: 'Loiro completo',
            preco: 'R$ 980',
            itens: ['Avaliação de fio', 'Mechas iluminadas', 'Matização', 'Hidratação de fechamento'],
          },
          {
            nome: 'Dia da noiva',
            preco: 'R$ 1.490',
            itens: ['Corte', 'Coloração', 'Hidratação', 'Maquiagem', 'Penteado com prova'],
          },
          {
            nome: 'Manhã de spa capilar',
            preco: 'R$ 420',
            itens: ['Escova', 'Hidratação profunda', 'Botox capilar leve', 'Café da manhã na casa'],
          },
        ],
        equipe: [
          { nome: 'Camila Ferraz', func: 'Cabeleireira e sócia', esp: 'Corte, visagismo e correção de cor', dias: 'Ter a sáb' },
          { nome: 'Débora Lima', func: 'Colorista sênior', esp: 'Loiros, mechas e neutralização', dias: 'Ter a sáb' },
          { nome: 'Renata Ito', func: 'Cabeleireira', esp: 'Cachos, ondas e corte a seco', dias: 'Qua a sáb' },
          { nome: 'Paula Siqueira', func: 'Maquiadora', esp: 'Noivas, madrinhas e penteado', dias: 'Qui a sáb' },
        ],
        antesDepois: [
          { titulo: 'Castanho escuro para loiro mel', antes: 'hair-before-dark-brown-long', depois: 'hair-after-honey-blonde-waves' },
          { titulo: 'Raiz marcada corrigida', antes: 'hair-before-grown-out-roots', depois: 'hair-after-blended-balayage' },
          { titulo: 'Fio elástico reconstruído', antes: 'hair-before-damaged-frizzy-ends', depois: 'hair-after-smooth-shiny-bob' },
        ],
      },
      equipe: [
        { nome: 'Camila Ferraz', funcao: 'Cabeleireira e sócia', especialidade: 'Corte, visagismo e correção de cor' },
        { nome: 'Débora Lima', funcao: 'Colorista sênior', especialidade: 'Loiros, mechas e neutralização' },
        { nome: 'Renata Ito', funcao: 'Cabeleireira', especialidade: 'Cachos, ondas e corte a seco' },
        { nome: 'Paula Siqueira', funcao: 'Maquiadora', especialidade: 'Noivas, madrinhas e penteado' },
      ],
      galeria: [
        { seed: 'balayage-blonde-hair-salon-rose', alt: 'Mechas loiras finalizadas com matização rosé' },
        { seed: 'hairstylist-foil-highlights-salon', alt: 'Colorista aplicando mechas com papel alumínio' },
        { seed: 'salon-interior-marble-mirrors-nude', alt: 'Salão com espelhos redondos e bancada de mármore' },
        { seed: 'hair-wash-basin-massage-relaxing', alt: 'Cliente no lavatório durante a massagem capilar' },
        { seed: 'blonde-hair-transformation-before-after', alt: 'Antes e depois de correção de loiro' },
      ],
      depoimentos: [
        { nome: 'Marina Toledo', papel: 'Cliente há 4 anos', nota: 5, texto: 'Já tinha perdido 3 dedos de comprimento em outro lugar. Aqui a Débora fez teste de mecha, explicou o que dava pra fazer no meu fio e entregou um loiro que não quebrou. Voltei a confiar em colorista.' },
        { nome: 'Beatriz Nogueira', papel: 'Noiva, casou em março', nota: 5, texto: 'Fiz prova do penteado um mês antes e no dia chegou igual. A Paula levou tudo, ficou até o último grampo. Minha mãe chorou, então tá aprovado.' },
        { nome: 'Sandra Kim', papel: 'Cliente desde a inauguração', nota: 5, texto: 'O que me segura aqui é o orçamento fechado. Você senta, eles olham o fio, dizem o valor e não muda. Em salão de bairro caro isso é raro.' },
      ],
      pacotes: [
        { nome: 'Clube Amora', desc: '4 escovas por mês, agendamento prioritário e 15% em qualquer química.', preco: 'R$ 420/mês', meta: 'mensal' },
        { nome: 'Dia da noiva', desc: 'Corte, coloração, hidratação, maquiagem e penteado, com prova inclusa.', preco: 'R$ 1.490', meta: 'pacote' },
      ],
      faq: [
        { q: 'Preciso ir antes pra fazer orçamento?', a: 'Sim, pra química é obrigatório. A avaliação leva 20 minutos, é gratuita e já sai com valor fechado. Se você fechar no mesmo dia, descontamos do serviço.' },
        { q: 'Vocês trabalham com cabelo com progressiva ou alisamento?', a: 'Trabalhamos, mas com protocolo separado. A progressiva muda o comportamento do fio e o tempo de processamento da mecha. Avisamos na avaliação.' },
        { q: 'Quanto tempo demora pra ficar loiro do castanho escuro?', a: 'Em média 2 a 3 visitas, com 20 a 30 dias entre elas. Quem promete loiro platinado em um dia só está arriscando o seu cabelo.' },
        { q: 'Tem estacionamento?', a: 'Temos convênio com o estacionamento da quadra, 3 horas por R$ 15. Na rua também tem vaga rotativa, mas é concorrido depois das 17h.' },
      ],
      contato: {
        whatsapp: '5511994120038',
        telefone: '(11) 4120-0038',
        endereco: 'Rua Domingos Fernandes, 412 — Vila Nova Conceição, São Paulo/SP',
        horario: 'Ter a sex, 9h às 20h · Sáb, 8h às 18h · Dom e seg, fechado',
        instagram: '@casaamora.hair',
        maps: 'https://maps.google.com/?q=Rua+Domingos+Fernandes+412+Vila+Nova+Conceicao',
      },
      seo: {
        title: 'Casa Amora — Salão de coloração e mechas na Vila Nova Conceição',
        description: 'Salão especializado em loiros, mechas e correção de cor na Vila Nova Conceição. Avaliação gratuita, orçamento fechado e agendamento pelo WhatsApp.',
      },
      tema: {
        accent: '#C4747F', accentDark: '#9C4F5C',
        glow: 'rgba(196,116,127,.26)', glow2: 'rgba(226,190,168,.22)',
        grad: '#E7A2A9,#F0D2C2 60%,#B98A6B',
        fonte: 'Fraunces',
      },
    },

    // ============================================================
    // 2 — CLÍNICA DE ESTÉTICA · PELE, CORPO E DEPILAÇÃO
    // ============================================================
    {
      slug: '2',
      posicionamento: 'estética',
      arquetipo: 'agenda',
      nome: 'Sálvia Estética Avançada',
      thumb: 'img/hero-800.webp',
      nomeCurto: 'Siena',
      bairro: 'Pinheiros',
      cidade: 'São Paulo',
      fundado: 2014,
      tagline: 'Diagnóstico de pele, protocolo por escrito e agenda online com a biomédica',
      hero: {
        eyebrow: 'Pinheiros · Seg a sáb',
        titulo: 'Protocolo com começo, sessão e <em>resultado</em>.',
        sub: 'Pele, corpo e depilação com plano escrito e horário marcado. A página completa está em templates/pages/beleza.mjs.',
        ctaPrimario: 'Marcar avaliação',
        ctaSecundario: 'Ver protocolos',
        stats: [
          { valor: '12', label: 'anos de clínica' },
          { valor: '4,9', label: 'no Google' },
          { valor: '40 min', label: 'a primeira visita' },
        ],
      },
      agenda: {
        servicos: [
          { nome: 'Avaliação de pele', dur: '40min', preco: 'R$ 0' },
          { nome: 'Limpeza de pele', dur: '1h10', preco: 'R$ 220' },
          { nome: 'Drenagem linfática', dur: '1h', preco: 'R$ 180' },
        ],
        profissionais: [
          { nome: 'Helena Vargas', func: 'Esteticista', dias: 'Seg a sáb' },
        ],
        horarios: ['09:00','11:00','14:00','16:00','18:00'],
        politica: ['Atraso acima de 15 minutos reagenda.'],
      },
      contato: {
        whatsapp: '5511913221587',
        telefone: '(11) 3090-4412',
        endereco: 'Rua dos Pinheiros, 498 — Pinheiros, São Paulo/SP',
        horario: 'Seg a sex, 9h às 20h · Sáb, 9h às 16h',
        instagram: '@clinicasiena',
        maps: 'https://maps.google.com/?q=Rua+dos+Pinheiros+498+Pinheiros',
      },
      seo: {
        title: 'Clínica Siena — Estética facial, corporal e depilação em Pinheiros',
        description: 'Protocolos de pele, corpo e depilação em Pinheiros, com horário marcado pelo WhatsApp.',
      },
            tema: {
        accent: '#1F6F5B', accentDark: '#154C3F',
        glow: 'rgba(31,111,91,.26)', glow2: 'rgba(180,210,196,.2)',
        grad: '#7dceB4,#1F6F5B 60%,#14332B',
        fonte: 'Newsreader',
      },
    },

    // ============================================================
    // 3 — STUDIO DE LASH & BROW · CÍLIOS E SOBRANCELHA · PRETO + DOURADO-ROSÉ
    // ============================================================
    {
      slug: '3',
      posicionamento: 'studio de bairro',
      arquetipo: 'servicos',
      nome: 'Cereja Studio',
      thumb: 'img/hero-800.webp',
      nomeCurto: 'Íris',
      bairro: 'Moema',
      cidade: 'São Paulo',
      fundado: 2019,
      tagline: 'Unhas, sobrancelha e cílios com preço no site e reserva em 3 toques',
      hero: {
        eyebrow: 'Moema · Atendimento individual, uma cliente por vez',
        titulo: 'Cílios e sobrancelha com <em>mapa</em> feito pro seu rosto.',
        sub: 'Nada de pacote padrão. Medimos o olho, desenhamos o formato e testamos o fio antes de colar. Você sai sabendo exatamente como cuidar e quando voltar.',
        ctaPrimario: 'Agendar meu horário',
        ctaSecundario: 'Ver técnicas e valores',
        stats: [
          { valor: '1.200', label: 'clientes fixas' },
          { valor: '4,9', label: 'no Google' },
          { valor: '21', label: 'dias de retorno' },
        ],
      },
      servicosPagina: {
        tabela: [
          { nome: 'Extensão fio a fio', desc: 'Um fio por cílio natural, mapa conforme o olho', preco: 'R$ 230', dur: '2h' },
          { nome: 'Volume brasileiro', desc: 'Leques de 3 a 4 fios, mais cheio sem pesar', preco: 'R$ 290', dur: '2h30' },
          { nome: 'Manutenção de cílios', desc: 'Retirada do crescimento e recolocação', preco: 'R$ 150', dur: '1h15' },
          { nome: 'Lash lifting + tintura', desc: 'Curva e escurece o cílio natural', preco: 'R$ 140', dur: '1h15' },
          { nome: 'Design de sobrancelha', desc: 'Mapeamento com visagismo, pinça e navalha', preco: 'R$ 80', dur: '40min' },
          { nome: 'Design com henna', desc: 'Preenche falha e desenha o arco', preco: 'R$ 95', dur: '45min' },
          { nome: 'Brow lamination', desc: 'Alinha os fios e deixa a sobrancelha cheia', preco: 'R$ 160', dur: '1h' },
          { nome: 'Buço na linha', desc: 'Depilação com cera quente e calmante', preco: 'R$ 35', dur: '15min' },
        ],
        combos: [
          {
            nome: 'Combo olhar completo',
            preco: 'R$ 270',
            itens: ['Extensão fio a fio', 'Design de sobrancelha com henna', 'Mesmo dia e mesma maca'],
          },
          {
            nome: 'Clube Íris',
            preco: 'R$ 420',
            itens: ['3 manutenções de cílios no trimestre', 'Valor fixo', 'Horário reservado'],
          },
        ],
        equipe: [
          { nome: 'Bianca Rocha', func: 'Lash designer e fundadora', esp: 'Fio a fio e correção de olho caído', dias: 'Ter a sáb' },
          { nome: 'Tainá Moura', func: 'Lash designer', esp: 'Volume brasileiro e russo', dias: 'Qua a sáb' },
          { nome: 'Sofia Kimura', func: 'Brow artist e lash designer', esp: 'Design, henna e lamination', dias: 'Ter a sáb' },
        ],
        antesDepois: [
          { titulo: 'Olho caído com fio a fio', antes: 'eyelash-before-sparse-short-lashes', depois: 'eyelash-after-natural-cat-eye-extension' },
          { titulo: 'Sobrancelha falhada com henna', antes: 'eyebrow-before-thin-patchy-shape', depois: 'eyebrow-after-henna-full-arch' },
          { titulo: 'Fios alinhados na lamination', antes: 'eyebrow-before-unruly-cowlick-brows', depois: 'eyebrow-after-lamination-sleek-brows' },
        ],
      },
      servicos: [
        { nome: 'Extensão fio a fio', desc: 'Um fio por cílio natural, efeito de rímel. Mapa conforme o formato do olho.', preco: 'R$ 230', meta: '2h' },
        { nome: 'Volume brasileiro', desc: 'Leques de 3 a 4 fios, mais preenchimento sem pesar.', preco: 'R$ 290', meta: '2h30' },
        { nome: 'Manutenção de cílios', desc: 'Retirada do crescimento e recolocação. Indicada a cada 21 dias.', preco: 'R$ 150', meta: '1h15' },
        { nome: 'Lash lifting + tintura', desc: 'Curva os cílios naturais e escurece. Dura de 6 a 8 semanas.', preco: 'R$ 140', meta: '1h15' },
        { nome: 'Design com henna', desc: 'Mapeamento, pinça e henna pra preencher falha. Sem dor, com espelho na mão.', preco: 'R$ 70', meta: '40min' },
        { nome: 'Brow lamination', desc: 'Alinha os fios e deixa a sobrancelha cheia por até 6 semanas.', preco: 'R$ 160', meta: '1h' },
      ],
      equipe: [
        { nome: 'Bianca Rocha', funcao: 'Lash designer e fundadora', especialidade: 'Fio a fio e correção de olho caído' },
        { nome: 'Tainá Moura', funcao: 'Lash designer', especialidade: 'Volume brasileiro e russo' },
        { nome: 'Sofia Kimura', funcao: 'Brow artist', especialidade: 'Design, henna e lamination' },
      ],
      galeria: [
        { seed: 'eyelash-extension-closeup-gold-studio', alt: 'Close de cílios fio a fio finalizados' },
        { seed: 'lash-artist-tweezers-client-eyes-closed', alt: 'Lash designer aplicando fios com pinça' },
        { seed: 'eyebrow-lamination-before-after', alt: 'Antes e depois da sobrancelha com lamination' },
        { seed: 'small-beauty-studio-black-gold-interior', alt: 'Studio pequeno com maca, espelho e detalhes dourados' },
        { seed: 'lash-map-drawing-eye-chart', alt: 'Mapa de cílios desenhado no papel antes da aplicação' },
      ],
      depoimentos: [
        { nome: 'Juliana Prado', papel: 'Cliente há 3 anos', nota: 5, texto: 'Tenho olho caído e já saí de outros lugares parecendo surpresa. A Bianca fez o mapa, explicou onde ia colocar fio mais longo e o resultado ficou natural. Só ela mexe nos meus cílios.' },
        { nome: 'Amanda Vieira', papel: 'Noiva, maio de 2026', nota: 5, texto: 'Fiz o teste 15 dias antes e no dia do casamento não teve nenhuma surpresa. Chorei, dancei e os cílios ficaram no lugar. Valeu cada centavo.' },
        { nome: 'Priscila Gomes', papel: 'Cliente de sobrancelha', nota: 4, texto: 'Amo o design, minha sobrancelha era falhada e hoje é outra. Só é difícil achar vaga, então marco sempre com um mês de antecedência.' },
      ],
      pacotes: [
        { nome: 'Combo olhar completo', desc: 'Extensão fio a fio + design de sobrancelha com henna no mesmo dia.', preco: 'R$ 270', meta: 'combo' },
        { nome: 'Clube Íris', desc: '3 manutenções no trimestre com valor fixo e horário reservado.', preco: 'R$ 420/trimestre', meta: 'trimestral' },
      ],
      faq: [
        { q: 'Dói pra colocar?', a: 'Não. A cliente fica de olho fechado, deitada, e a maioria dorme. O que incomoda é ficar 2 horas parada, não a aplicação.' },
        { q: 'Posso molhar no mesmo dia?', a: 'Nas primeiras 24 horas, não. Evite vapor, piscina e choro nesse período. Depois é vida normal, só não use rímel à prova d\u2019água em cima.' },
        { q: 'Quanto tempo dura?', a: 'De 3 a 4 semanas caindo naturalmente, porque o cílio natural também cai. A manutenção a cada 21 dias mantém o efeito cheio.' },
        { q: 'Atende gestante?', a: 'Atende, com cola sem formol e ventilação. Mas pedimos liberação do obstetra e agendamos no período da manhã, quando o studio está mais vazio.' },
      ],
      contato: {
        whatsapp: '5511995604182',
        telefone: '(11) 5604-1823',
        endereco: 'Alameda dos Maracatins, 638 — sala 42, Moema, São Paulo/SP',
        horario: 'Ter a sáb, 9h às 19h · Seg, 12h às 18h · Dom, fechado',
        instagram: '@studioiris.lash',
        maps: 'https://maps.google.com/?q=Alameda+dos+Maracatins+638+Moema',
      },
      seo: {
        title: 'Studio Íris — Extensão de cílios e sobrancelha em Moema',
        description: 'Studio de lash e brow em Moema. Extensão fio a fio, volume brasileiro, lash lifting e design de sobrancelha com mapa personalizado. Agende pelo WhatsApp.',
      },
      tema: {
        accent: '#C9A46B', accentDark: '#8A6A3A',
        glow: 'rgba(201,164,107,.28)', glow2: 'rgba(232,186,192,.18)',
        grad: '#E3C08A,#C9A46B 60%,#2A2320',
        fonte: 'Jost',
      },
    },
  ],
};
