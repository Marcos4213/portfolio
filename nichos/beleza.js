export default {
  slug: 'beleza',
  label: 'Salão & Barbearia',
  icone: '✂️',
  nichoFoco: 'serviços, equipe e agendamento',

  variants: [
    // ============================================================
    // 1 — SALÃO FEMININO PREMIUM · COLORAÇÃO E MECHAS · ROSÉ + NUDE
    // ============================================================
    {
      slug: '1',
      posicionamento: 'premium',
      arquetipo: 'servicos',
      nome: 'Casa Amora',
      nomeCurto: 'Amora',
      bairro: 'Vila Nova Conceição',
      cidade: 'São Paulo',
      fundado: 2016,
      tagline: 'Coloração autoral, mechas sob medida e um café que você não precisa pedir',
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
    // 2 — BARBEARIA CLÁSSICA · CORTE, BARBA E PLANO MENSAL · COURO + PRETO
    // ============================================================
    {
      slug: '2',
      posicionamento: 'clássico',
      arquetipo: 'agenda',
      nome: 'Barbearia Malta',
      nomeCurto: 'Malta',
      bairro: 'Tatuapé',
      cidade: 'São Paulo',
      fundado: 2011,
      tagline: 'Corte na tesoura, barba na toalha quente e cadeira reservada no seu nome',
      hero: {
        eyebrow: 'Tatuapé · Seg a sáb, 9h às 20h',
        titulo: 'Aqui o seu horário é <em>seu</em>. Não é fila.',
        sub: 'Barbearia de bairro desde 2011. Você marca a hora, senta na cadeira na hora e sai com corte e barba feitos por quem conhece o seu cabelo.',
        ctaPrimario: 'Marcar horário',
        ctaSecundario: 'Ver plano mensal',
        stats: [
          { valor: '14', label: 'anos no Tatuapé' },
          { valor: '6', label: 'barbeiros fixos' },
          { valor: '4,8', label: 'no Google' },
        ],
      },
      agenda: {
        servicos: [
          { nome: 'Corte tradicional', dur: '40min', preco: 'R$ 55' },
          { nome: 'Barba completa', dur: '30min', preco: 'R$ 45' },
          { nome: 'Corte + barba', dur: '1h10', preco: 'R$ 90' },
          { nome: 'Sobrancelha na navalha', dur: '15min', preco: 'R$ 25' },
          { nome: 'Pigmentação de barba', dur: '30min', preco: 'R$ 40' },
          { nome: 'Corte infantil (até 10 anos)', dur: '30min', preco: 'R$ 45' },
        ],
        profissionais: [
          { nome: 'Rogério', func: 'Barbeiro master', dias: 'Ter a sáb' },
          { nome: 'Diego', func: 'Barbeiro', dias: 'Ter a sáb' },
          { nome: 'Willian', func: 'Barbeiro', dias: 'Qua a sáb' },
          { nome: 'Éder', func: 'Barbeiro', dias: 'Ter a sáb' },
        ],
        horarios: [
          '09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
          '13:30', '14:00', '14:30', '15:00', '15:30',
          '16:00', '16:30', '17:00', '17:30', '18:00', '18:30',
        ],
        politica: [
          'Atraso acima de 15 min entra como encaixe e pode esperar até 40 min.',
          'Cancelou com menos de 2h de antecedência? Cobramos metade na próxima visita.',
          'Terça a sábado, das 9h às 19h. Domingo e segunda a navalha descansa.',
        ],
      },
      servicos: [
        { nome: 'Corte tradicional', desc: 'Máquina, tesoura e navalha no acabamento. Lavagem incluída.', preco: 'R$ 55', meta: '40min' },
        { nome: 'Barba completa', desc: 'Toalha quente, óleo, navalha e balm pra fechar.', preco: 'R$ 45', meta: '30min' },
        { nome: 'Corte + barba', desc: 'O combo da casa. Sai pronto pra semana inteira.', preco: 'R$ 90', meta: '1h10' },
        { nome: 'Degradê na máquina', desc: 'Fade fechado, do zero ao topo, com desenho na navalha.', preco: 'R$ 65', meta: '45min' },
        { nome: 'Pigmentação de barba', desc: 'Preenche falha e disfarça grisalho por 3 a 4 semanas.', preco: 'R$ 40', meta: '30min' },
        { nome: 'Corte infantil (até 10 anos)', desc: 'Com paciência de quem tem filho. Desenho grátis se pedir.', preco: 'R$ 45', meta: '30min' },
      ],
      equipe: [
        { nome: 'Rogério Bastos', funcao: 'Barbeiro master e dono', especialidade: 'Corte na tesoura e clássico' },
        { nome: 'Diego Alencar', funcao: 'Barbeiro', especialidade: 'Degradê e desenho' },
        { nome: 'Willian Prado', funcao: 'Barbeiro', especialidade: 'Barba, navalha e pigmentação' },
        { nome: 'Éder Munhoz', funcao: 'Barbeiro', especialidade: 'Corte infantil e social' },
      ],
      galeria: [
        { seed: 'classic-barbershop-leather-chairs-black', alt: 'Cadeiras de couro e espelhos da barbearia' },
        { seed: 'barber-hot-towel-shave-straight-razor', alt: 'Barba feita com toalha quente e navalha' },
        { seed: 'men-fade-haircut-barbershop-mirror', alt: 'Degradê finalizado, cliente olhando no espelho' },
        { seed: 'barber-tools-scissors-combs-leather', alt: 'Tesouras, pentes e navalha sobre a bancada de couro' },
        { seed: 'barbershop-waiting-room-wood-beer-fridge', alt: 'Sala de espera com madeira, TV e geladeira de cerveja' },
      ],
      depoimentos: [
        { nome: 'Cláudio Ferraz', papel: 'Cliente há 11 anos', nota: 5, texto: 'Corto com o Rogério desde quando a barbearia era uma porta só. Nunca precisei explicar duas vezes como eu gosto. Isso não tem preço.' },
        { nome: 'Thiago Ramos', papel: 'Plano mensal', nota: 5, texto: 'Pago o plano e vou toda quinta. Chego, sento, quinze minutos depois tô na rua. Melhor investimento que fiz pra minha própria cara.' },
        { nome: 'Marcos Aurélio', papel: 'Pai do Enzo, 6 anos', nota: 4, texto: 'Meu filho tinha medo de máquina. O Éder deixou ele segurar o pente, conversou, e saiu de lá rindo. Só acho que podia ter mais vaga no sábado.' },
      ],
      pacotes: [
        { nome: 'Plano Corte', desc: '4 cortes por mês, horário fixo reservado e 10% em produto.', preco: 'R$ 160/mês', meta: 'mensal' },
        { nome: 'Plano Corte + Barba', desc: '4 combos no mês, cadeira reservada e prioridade no encaixe.', preco: 'R$ 290/mês', meta: 'mensal' },
        { nome: 'Pai e filho', desc: 'Corte dos dois no mesmo horário, toda semana ou a cada 15 dias.', preco: 'R$ 85', meta: 'combo' },
      ],
      faq: [
        { q: 'O plano mensal tem fidelidade?', a: 'Não. Você paga mês a mês e cancela quando quiser, avisando até o dia 25. As visitas não acumulam pro mês seguinte.' },
        { q: 'Atende por ordem de chegada?', a: 'Só se sobrar janela. O certo é marcar pelo WhatsApp. Encaixe sem hora marcada a gente cobra R$ 10 a mais e você pode esperar até 40 minutos.' },
        { q: 'Dá pra reservar sempre o mesmo barbeiro?', a: 'Dá. Quem é do plano já tem o barbeiro e o horário fixos. Fora do plano, é só pedir o nome dele na hora de marcar.' },
        { q: 'Vocês vendem produto pra levar?', a: 'Sim, pomada, óleo de barba e shampoo. Só vendemos o que a gente usa na cadeira. Se não serve pro seu cabelo, falamos na sua cara.' },
      ],
      contato: {
        whatsapp: '5511993287041',
        telefone: '(11) 3287-0416',
        endereco: 'Rua Serra de Bragança, 1.084 — Tatuapé, São Paulo/SP',
        horario: 'Seg a sex, 9h às 20h · Sáb, 8h às 18h · Dom, fechado',
        instagram: '@barbeariamalta',
        maps: 'https://maps.google.com/?q=Rua+Serra+de+Braganca+1084+Tatuape',
      },
      seo: {
        title: 'Barbearia Malta — Corte, barba e plano mensal no Tatuapé',
        description: 'Barbearia clássica no Tatuapé desde 2011. Corte na tesoura, barba com toalha quente, plano mensal com horário fixo e agendamento por WhatsApp.',
      },
      tema: {
        accent: '#B07840', accentDark: '#7A4A22',
        glow: 'rgba(176,120,64,.26)', glow2: 'rgba(214,180,128,.16)',
        grad: '#C98F4F,#8B5A2B 60%,#1A1614',
        fonte: 'Oswald',
      },
    },

    // ============================================================
    // 3 — STUDIO DE LASH & BROW · CÍLIOS E SOBRANCELHA · PRETO + DOURADO-ROSÉ
    // ============================================================
    {
      slug: '3',
      posicionamento: 'boutique',
      arquetipo: 'servicos',
      nome: 'Studio Íris',
      nomeCurto: 'Íris',
      bairro: 'Moema',
      cidade: 'São Paulo',
      fundado: 2019,
      tagline: 'Um olhar feito pra você acordar pronta — sem rímel e sem retoque',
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
