export default {
  slug: 'otica',
  label: 'Ótica',
  icone: '👓',
  nichoFoco: 'produtos, marcas e localização',

  variants: [
    {
      slug: '1',
      posicionamento: 'boutique de grife',
      arquetipo: 'loja',
      nome: 'Óptica Áurea',
      nomeCurto: 'Áurea',
      bairro: 'Jardins',
      cidade: 'São Paulo',
      fundado: 2008,
      tagline: 'Armação de grife com ajuste de alfaiate',

      hero: {
        eyebrow: 'Jardins · Atendimento com hora marcada',
        titulo: 'A armação certa muda <em>o seu rosto</em> inteiro.',
        sub: 'Trabalhamos com Ray-Ban, Prada e Oakley originais, com ajuste feito à mão e uma hora só sua. Você senta, prova com calma e sai com o óculos que combina com você — não com o que está na vitrine.',
        ctaPrimario: 'Marcar atendimento',
        ctaSecundario: 'Ver armações',
        stats: [
          { valor: '18', label: 'anos de balcão' },
          { valor: '4,9', label: 'no Google' },
          { valor: '1h', label: 'só pra você' },
        ],
      },

      produtos: [
        { nome: 'Armações Ray-Ban', desc: 'Acetato e metal, do clássico ao lançamento da temporada.', preco: 'R$ 890', meta: 'a partir de' },
        { nome: 'Armações Prada', desc: 'Linha importada com certificado e lente de demonstração.', preco: 'R$ 1.890', meta: 'a partir de' },
        { nome: 'Oakley esportivo', desc: 'Haste firme pra corrida e bike, com lente polarizada.', preco: 'R$ 1.240', meta: 'a partir de' },
        { nome: 'Multifocal digital', desc: 'Medição ponto a ponto, sem aquela faixa embaçada na transição.', preco: 'R$ 1.450', meta: 'o par' },
        { nome: 'Sol com grau', desc: 'Sua receita dentro da armação de sol que você escolher.', preco: 'R$ 690', meta: 'a partir de' },
        { nome: 'Ajuste vitalício', desc: 'Comprou aqui, a gente ajusta e polimenta de graça, sempre.', preco: 'Grátis', meta: 'clientes Áurea' },
      ],

      loja: {
        banner: {
          selo: 'Coleção verão',
          titulo: 'Lente pronta em 1 hora',
          sub: 'Traga sua receita e saia com o óculos no rosto no mesmo dia.',
          cta: 'Ver coleção',
        },
        beneficios: [
          { icone: '🛠️', titulo: 'Ajuste à mão, pra sempre', desc: 'Comprou na Áurea, ajustamos e polimos de graça em qualquer visita.' },
          { icone: '🧾', titulo: 'Nota e certificado', desc: 'Toda peça sai com nota, certificado do fabricante e 1 ano de garantia.' },
          { icone: '💳', titulo: '10x sem juros', desc: 'E 5% de desconto no Pix, inclusive no multifocal digital.' },
        ],
        categorias: [
          { id: 'grau', nome: 'Grau', icone: '👓', qtd: 64 },
          { id: 'sol', nome: 'Sol', icone: '🕶️', qtd: 38 },
          { id: 'infantil', nome: 'Infantil', icone: '🧒', qtd: 14 },
          { id: 'esportivo', nome: 'Esportivo', icone: '🚴', qtd: 12 },
          { id: 'lentes', nome: 'Lentes', icone: '🔍', qtd: 9 },
        ],
        produtos: [
          { nome: 'Ray-Ban Wayfarer preta', cat: 'grau', preco: 'R$ 890', de: 'R$ 1.090', desc: 'Acetato preto original, com lente de demonstração e certificado.', badge: 'Mais vendido', imagem: 'ray-ban-wayfarer-black-acetate' },
          { nome: 'Prada oval caramelo', cat: 'grau', preco: 'R$ 1.290', desc: 'Acetato importado cor mel, plaqueta dourada e haste fina.', badge: 'Novo', imagem: 'prada-oval-caramel-acetate' },
          { nome: 'Ray-Ban Clubmaster', cat: 'grau', preco: 'R$ 990', desc: 'Metal com aro de acetato, o clássico que fica bem em todo mundo.', imagem: 'ray-ban-clubmaster-metal-browline' },
          { nome: 'Ray-Ban Aviador dourado', cat: 'sol', preco: 'R$ 790', de: 'R$ 890', desc: 'Lente verde G-15 com proteção UV total e haste dourada.', badge: '-11%', imagem: 'ray-ban-aviator-gold-green-lens' },
          { nome: 'Prada cat-eye preto', cat: 'sol', preco: 'R$ 890', desc: 'Bico levantado, lente marrom degradê e detalhe dourado na haste.', imagem: 'prada-cat-eye-black-sunglasses' },
          { nome: 'Oakley Holbrook polarizado', cat: 'sol', preco: 'R$ 690', desc: 'Corta o reflexo do asfalto e da água, com haste que não escorrega.', imagem: 'oakley-holbrook-polarized-sunglasses' },
          { nome: 'Ray-Ban Junior redondo', cat: 'infantil', preco: 'R$ 490', desc: 'Versão infantil do clássico, com haste flexível e plaqueta macia.', imagem: 'ray-ban-junior-round-kids-glasses' },
          { nome: 'Oakley Jawbreaker', cat: 'esportivo', preco: 'R$ 1.190', desc: 'Ciclismo e corrida, lente polarizada e encaixe firme no rosto.', imagem: 'oakley-jawbreaker-cycling-sunglasses' },
          { nome: 'Multifocal digital', cat: 'lentes', preco: 'R$ 690', desc: 'Medição ponto a ponto, sem faixa embaçada na transição.', imagem: 'progressive-lens-digital-closeup' },
          { nome: 'Antirreflexo premium', cat: 'lentes', preco: 'R$ 320', desc: 'Tira o reflexo da tela e ajuda no fim do dia na frente do computador.', imagem: 'anti-reflective-lens-blue-coating' },
        ],
        colecao: {
          titulo: 'Grau + sol no mesmo pedido',
          sub: 'Escolhe a armação de grau e leva o sol da mesma marca com 20% off.',
          cta: 'Montar meu par',
          imagem: 'eyeglasses-sunglasses-pair-flatlay',
        },
      },

      galeria: [
        { seed: 'designer-eyewear-boutique-display', alt: 'Vitrine da boutique com armações de grife em exposição' },
        { seed: 'luxury-eyeglasses-fitting-mirror', alt: 'Cliente provando armação importada em frente ao espelho' },
        { seed: 'ray-ban-sunglasses-closeup-gold', alt: 'Óculos de sol Ray-Ban com detalhe dourado na haste' },
        { seed: 'optician-adjusting-temple-handmade', alt: 'Óptico ajustando a haste da armação à mão' },
        { seed: 'black-gold-optical-store-interior', alt: 'Interior da loja em preto e dourado com balcão de atendimento' },
      ],

      depoimentos: [
        { nome: 'Helena Prado', papel: 'advogada, cliente desde 2021', nota: 5, texto: 'Provei umas quinze armações e ninguém me apressou. Saí com a Prada e com a sensação de ter acertado de verdade.' },
        { nome: 'Rodrigo Menezes', papel: 'arquiteto', nota: 5, texto: 'O multifocal deles é outro nível. Parei de tirar o óculos pra ler o celular no meio da reunião.' },
        { nome: 'Cristina Lemos', papel: 'cliente há 8 anos', nota: 5, texto: 'Compro óculos aqui desde 2016. Ajuste, polimento, parafuso — nunca cobraram um centavo.' },
      ],

      pacotes: [],

      faq: [
        { q: 'As armações são originais? Têm garantia?', a: 'Só trabalhamos com distribuidor oficial. Cada armação sai com nota, certificado e um ano de garantia contra defeito de fabricação.' },
        { q: 'Preciso de receita pra comprar armação?', a: 'Pra armação, não. Pra lente de grau, sim — e se a sua tiver mais de um ano, a gente refaz o exame aqui mesmo.' },
        { q: 'Quanto tempo leva pra ficar pronto?', a: 'Monofocal simples fica em 3 dias úteis. Multifocal digital, de 5 a 7. Armação com a receita na mão você leva na hora.' },
        { q: 'Dá pra parcelar?', a: 'Em até 10x sem juros no cartão. À vista no Pix, 5% de desconto.' },
      ],

      contato: {
        whatsapp: '5511974100820',
        telefone: '(11) 3061-4482',
        endereco: 'Rua Oscar Freire, 1.248 — Jardins, São Paulo/SP',
        horario: 'Seg a sex, 10h às 19h · Sáb, 10h às 16h',
        instagram: '@opticaaurea',
        maps: 'https://maps.google.com/?q=Rua+Oscar+Freire+Jardins+Sao+Paulo',
      },

      seo: {
        title: 'Óptica Áurea — Armações de grife e lentes sob medida nos Jardins',
        description: 'Ray-Ban, Prada e Oakley originais com atendimento por hora marcada, ajuste artesanal e multifocal digital nos Jardins, São Paulo.',
      },

      tema: {
        accent: '#C9A24B', accentDark: '#8A6B2A',
        glow: 'rgba(201,162,75,.26)', glow2: 'rgba(24,24,24,.22)',
        grad: '#EFDCA8,#C9A24B 60%,#7A5B22',
        fonte: 'Cormorant Garamond',
      },
    },

    {
      slug: '2',
      posicionamento: 'popular com exame gratuito',
      arquetipo: 'agenda',
      nome: 'Ótica Visão Certa',
      nomeCurto: 'Visão Certa',
      bairro: 'Vila Alpina',
      cidade: 'São Paulo',
      fundado: 2014,
      tagline: 'Exame grátis, preço na parede, óculos em 3 dias',

      hero: {
        eyebrow: 'Vila Alpina · Exame de vista grátis todo dia',
        titulo: 'Exame de graça e óculos <em>a partir de R$ 129</em>.',
        sub: 'Ótica de bairro há 12 anos. A gente mede sua vista na hora, mostra o preço sem enrolação e entrega em até 3 dias. Sem taxa escondida, sem vendedor em cima de você.',
        ctaPrimario: 'Agendar exame grátis',
        ctaSecundario: 'Ver preços',
        stats: [
          { valor: '12', label: 'anos na Vila Alpina' },
          { valor: 'Grátis', label: 'o exame de vista' },
          { valor: '3 dias', label: 'pra ficar pronto' },
        ],
      },

      produtos: [
        { nome: 'Óculos completo com grau', desc: 'Armação mais lente monofocal simples, sai pronto pra usar.', preco: 'R$ 129', meta: 'a partir de' },
        { nome: 'Armação infantil reforçada', desc: 'Flexível, com elástico atrás e 6 meses de garantia contra quebra.', preco: 'R$ 99', meta: 'a partir de' },
        { nome: 'Lente antirreflexo', desc: 'Tira o reflexo da tela e alivia o cansaço do fim do dia.', preco: 'R$ 79', meta: 'o par' },
        { nome: 'Sol com proteção UV', desc: 'Lente polarizada com proteção total, vários modelos na prateleira.', preco: 'R$ 89', meta: 'a partir de' },
        { nome: '2ª via de receita', desc: 'Perdeu o papel? Refazemos o exame e emitimos na hora.', preco: 'R$ 25', meta: 'junto com o exame' },
        { nome: 'Conserto de óculos', desc: 'Solda de haste, plaqueta nova e ajuste. Fica no mesmo dia.', preco: 'R$ 15', meta: 'a partir de' },
      ],

      agenda: {
        servicos: [
          { nome: 'Exame de vista completo', dur: '30 min', preco: 'Grátis' },
          { nome: 'Adaptação de lentes de grau', dur: '20 min', preco: 'Grátis' },
          { nome: 'Ajuste de armação', dur: '15 min', preco: 'Grátis' },
          { nome: 'Exame infantil (a partir de 3 anos)', dur: '40 min', preco: 'Grátis' },
        ],
        profissionais: [
          { nome: 'Célia Nakamura', func: 'Optometrista', dias: 'Seg a sáb' },
          { nome: 'Wagner Alves', func: 'Optometrista', dias: 'Seg a sex' },
          { nome: 'Débora Fontes', func: 'Optometrista infantil', dias: 'Ter a sáb' },
        ],
        horarios: ['09:00', '09:30', '10:00', '10:30', '11:00', '11:30', '13:30', '14:00', '14:30', '15:00', '15:30', '16:00', '16:30', '17:00'],
        politica: [
          'Atraso acima de 15 min remarca para o próximo horário livre.',
          'Sábado atendemos até as 13h — o último exame começa 12h30.',
          'Exame é grátis e sem obrigação de compra; a receita é sua e vai com você.',
        ],
      },

      galeria: [
        { seed: 'neighborhood-optician-eye-exam-equipment', alt: 'Sala de exame de vista com aparelho de refração' },
        { seed: 'budget-eyeglasses-display-racks', alt: 'Prateleira de armações populares organizadas por preço' },
        { seed: 'child-flexible-glasses-fitting', alt: 'Criança experimentando armação flexível na ótica' },
        { seed: 'optician-repairing-screw-eyeglasses', alt: 'Óptico consertando parafuso de óculos no balcão' },
        { seed: 'blue-storefront-optical-shop-street', alt: 'Fachada azul da ótica na rua do bairro' },
      ],

      depoimentos: [
        { nome: 'Márcia Souza', papel: 'auxiliar de enfermagem', nota: 5, texto: 'Fiz o exame de graça e saí com o óculos no mesmo dia por R$ 149. Já indiquei pra metade do pessoal do posto.' },
        { nome: 'Antônio Ferreira', papel: 'aposentado, mora na Vila Alpina', nota: 5, texto: 'Levei meu óculos velho pra arrumar a haste. Fizeram na hora e não quiseram cobrar. Voltei semana passada pra comprar um novo.' },
        { nome: 'Juliana Prado', papel: 'mãe do Théo, 7 anos', nota: 5, texto: 'O Théo quebrou dois óculos em um mês. Aqui a armação é flexível e ainda trocaram sem discussão.' },
      ],

      pacotes: [],

      faq: [
        { q: 'O exame é grátis mesmo, sem pegadinha?', a: 'É grátis e sem compromisso de compra. Você faz o exame, leva a receita e decide depois. Só pedimos que agende pra não pegar fila.' },
        { q: 'Quanto tempo demora pra ficar pronto?', a: 'Grau simples fica em 3 dias úteis. Se a lente for muito alta, pode chegar a 5 — a gente avisa no WhatsApp quando chegar.' },
        { q: 'Vocês atendem convênio?', a: 'Não trabalhamos com convênio, e é justamente por isso que o preço é esse. O exame é gratuito pra todo mundo, com ou sem plano.' },
        { q: 'Dá pra pagar parcelado?', a: 'Em até 3x sem juros no cartão. No Pix ou em dinheiro, 5% de desconto.' },
      ],

      contato: {
        whatsapp: '5511982663047',
        telefone: '(11) 2742-6610',
        endereco: 'Rua Cachoeira, 486 — Vila Alpina, São Paulo/SP',
        horario: 'Seg a sex, 9h às 18h · Sáb, 9h às 14h',
        instagram: '@oticavisaocerta',
        maps: 'https://maps.google.com/?q=Vila+Alpina+Sao+Paulo',
      },

      seo: {
        title: 'Ótica Visão Certa — Exame de vista grátis na Vila Alpina',
        description: 'Exame de vista gratuito, óculos completos a partir de R$ 129 e conserto no mesmo dia na Vila Alpina, zona leste de São Paulo.',
      },

      tema: {
        accent: '#1D4ED8', accentDark: '#173FA8',
        glow: 'rgba(29,78,216,.24)', glow2: 'rgba(56,189,248,.18)',
        grad: '#7CB3FF,#1D4ED8 60%,#0B2E8A',
        fonte: 'Manrope',
      },
    },

    {
      slug: '3',
      posicionamento: 'infantil e esportivo',
      arquetipo: 'loja',
      nome: 'Ótica Pique',
      nomeCurto: 'Pique',
      bairro: 'Campestre',
      cidade: 'Santo André',
      fundado: 2019,
      tagline: 'Óculos que aguentam criança e acompanham seu treino',

      hero: {
        eyebrow: 'Campestre · Santo André · Infantil e esportivo',
        titulo: 'Óculos que <em>aguentam criança</em> e acompanham seu treino.',
        sub: 'Armação infantil flexível com garantia contra quebra e lente polarizada pra corrida, bike e futebol. A gente mede a vista da criançada com paciência e testa a resistência na sua frente, antes de você pagar.',
        ctaPrimario: 'Agendar avaliação',
        ctaSecundario: 'Ver modelos',
        stats: [
          { valor: '600', label: 'pares entregues' },
          { valor: '4,9', label: 'no Google' },
          { valor: '1 ano', label: 'de garantia' },
        ],
      },

      produtos: [
        { nome: 'Armação infantil flexível', desc: 'TR90 que dobra e volta, com elástico atrás e plaqueta macia.', preco: 'R$ 189', meta: 'a partir de' },
        { nome: 'Kit criança + 2ª via', desc: 'Comprou a armação, a segunda sai pela metade do preço em até 1 ano.', preco: 'R$ 94', meta: 'a 2ª via' },
        { nome: 'Sol esportivo polarizado', desc: 'Encaixe firme pra corrida, pedal e trilha, com lente polarizada.', preco: 'R$ 249', meta: 'a partir de' },
        { nome: 'Polarizada infantil', desc: 'Corta o reflexo da água e do asfalto, com proteção UV400.', preco: 'R$ 149', meta: 'o par' },
        { nome: 'Fotocromática esportiva', desc: 'Clareia na sombra e escurece no sol, sem trocar de óculos.', preco: 'R$ 320', meta: 'o par' },
        { nome: 'Armação de grau esportiva', desc: 'Haste emborrachada que não escorrega no suor do treino.', preco: 'R$ 279', meta: 'a partir de' },
      ],

      loja: {
        banner: {
          selo: 'Volta às aulas',
          titulo: 'Armação que aguenta o recreio',
          sub: 'Infantil flexível com 1 ano de garantia contra quebra — e troca na hora.',
          cta: 'Ver linha infantil',
        },
        beneficios: [
          { icone: '💪', titulo: 'Quebrou? Troca', desc: 'Garantia de 1 ano cobre queda, bola e irmão mais novo, sem discussão.' },
          { icone: '🧪', titulo: 'Teste na sua frente', desc: 'A gente torce, dobra e solta a armação no balcão antes de você levar.' },
          { icone: '🚚', titulo: 'Motoboy no ABC', desc: 'Entrega no mesmo dia em Santo André, São Bernardo e São Caetano.' },
        ],
        categorias: [
          { id: 'infantil', nome: 'Infantil', icone: '🧒', qtd: 26 },
          { id: 'esportivo', nome: 'Esportivo', icone: '🚴', qtd: 18 },
          { id: 'polarizado', nome: 'Polarizado', icone: '🕶️', qtd: 14 },
          { id: 'grau', nome: 'Grau', icone: '👓', qtd: 22 },
          { id: 'acessorios', nome: 'Acessórios', icone: '🎒', qtd: 15 },
        ],
        produtos: [
          { nome: 'Infantil TR90 flexível', cat: 'infantil', preco: 'R$ 189', de: 'R$ 240', desc: 'Dobra, torce e volta ao lugar. Elástico atrás e plaqueta macia.', badge: 'Mais vendido', imagem: 'kids-flexible-tr90-glasses-blue' },
          { nome: 'Infantil com elástico', cat: 'infantil', preco: 'R$ 229', desc: 'Faixa ajustável atrás da cabeça, pra não cair no recreio.', imagem: 'kids-glasses-elastic-strap-red' },
          { nome: 'Sol infantil polarizado', cat: 'polarizado', preco: 'R$ 159', desc: 'Corta o reflexo da piscina e do asfalto, com UV400 e haste macia.', imagem: 'kids-polarized-sunglasses-pool' },
          { nome: 'Sol esportivo polarizado', cat: 'esportivo', preco: 'R$ 249', desc: 'Encaixe firme pra corrida e pedal, lente polarizada e haste emborrachada.', badge: 'Novo', imagem: 'sport-sunglasses-polarized-running' },
          { nome: 'Fotocromática esportiva', cat: 'esportivo', preco: 'R$ 320', desc: 'Clareia na sombra e escurece no sol, sem trocar de óculos no treino.', imagem: 'photochromic-sport-lens-cycling' },
          { nome: 'Clipe de grau magnético', cat: 'acessorios', preco: 'R$ 189', desc: 'Encaixa por ímã no óculos de grau e vira sol em dois segundos.', imagem: 'magnetic-clip-on-sunglasses-lens' },
          { nome: 'Cordinha ajustável', cat: 'acessorios', preco: 'R$ 29', desc: 'Silicone que não machuca a orelha, nas cores da escola e do time.', imagem: 'glasses-strap-silicone-kids-colors' },
          { nome: 'Armação de grau esportiva', cat: 'grau', preco: 'R$ 279', desc: 'Haste emborrachada que segura no suor, serve pra lente de grau.', imagem: 'sport-prescription-frame-rubber-temple' },
          { nome: 'Polarizada infantil (par)', cat: 'polarizado', preco: 'R$ 149', desc: 'A lente pra colocar na armação que a criança já tem, com UV400.', imagem: 'polarized-lens-pair-kids-blue' },
          { nome: 'Sol polarizado adulto', cat: 'polarizado', preco: 'R$ 199', desc: 'Pra quem acompanha o filho no treino e quer o mesmo conforto.', imagem: 'adult-polarized-sunglasses-outdoor' },
        ],
        colecao: {
          titulo: 'Kit volta às aulas',
          sub: 'Armação infantil flexível + cordinha + 2ª via pela metade do preço.',
          cta: 'Montar kit escolar',
          imagem: 'kids-glasses-school-backpack-flatlay',
        },
      },

      galeria: [
        { seed: 'kids-flexible-glasses-playing-soccer', alt: 'Criança jogando bola com armação flexível' },
        { seed: 'sport-sunglasses-cycling-polarized', alt: 'Ciclista usando óculos de sol esportivo polarizado' },
        { seed: 'child-eye-exam-friendly-optician', alt: 'Óptico fazendo exame de vista em criança' },
        { seed: 'red-coral-optical-store-kids-corner', alt: 'Canto infantil da loja em vermelho e coral' },
        { seed: 'swimming-pool-polarized-sunglasses-kid', alt: 'Criança na beira da piscina com óculos polarizado' },
        { seed: 'running-trail-sunglasses-sweat', alt: 'Corredor de trilha com óculos esportivo emborrachado' },
      ],

      depoimentos: [
        { nome: 'Patrícia Nunes', papel: 'mãe da Alice e do Bento', nota: 5, texto: 'A Alice quebrou a armação na escola. Trocaram na garantia em dois dias, sem pergunta chata e sem cobrar nada.' },
        { nome: 'Fábio Rangel', papel: 'corredor amador', nota: 5, texto: 'Uso o polarizado no treino de rua e não escorrega nem com suor. Já é o terceiro que compro aqui.' },
        { nome: 'Simone Duarte', papel: 'professora, mãe do Caio', nota: 5, texto: 'Levei meu filho de 5 anos achando que ia ser drama. A moça transformou em brincadeira e ele saiu feliz com o óculos.' },
      ],

      pacotes: [],

      faq: [
        { q: 'E se a criança quebrar a armação?', a: 'A garantia de 1 ano cobre quebra por uso normal — queda, bola, irmão mais novo. A gente troca e você não paga nada.' },
        { q: 'A partir de que idade dá pra fazer exame?', a: 'A partir de 3 anos, com teste de figuras. Antes disso, indicamos um oftalmopediatra e fazemos só a armação sob medida.' },
        { q: 'O óculos esportivo serve pra quem usa grau?', a: 'Serve. Montamos a lente de grau dentro da armação esportiva, inclusive polarizada e fotocromática.' },
        { q: 'Vocês atendem no fim de semana?', a: 'Sábado até 15h. Pra quem treina ou tem escola, dá pra deixar marcado no fim da tarde durante a semana.' },
      ],

      contato: {
        whatsapp: '5511994550318',
        telefone: '(11) 4436-7729',
        endereco: 'Av. Portugal, 1.130 — Campestre, Santo André/SP',
        horario: 'Seg a sex, 9h às 19h · Sáb, 9h às 15h',
        instagram: '@opticapique',
        maps: 'https://maps.google.com/?q=Campestre+Santo+Andre',
      },

      seo: {
        title: 'Ótica Pique — Óculos infantil e esportivo em Santo André',
        description: 'Armação infantil flexível com garantia de 1 ano, lente polarizada e óculos esportivo de grau no Campestre, Santo André.',
      },

      tema: {
        accent: '#E8452C', accentDark: '#A82A18',
        glow: 'rgba(232,69,44,.26)', glow2: 'rgba(255,150,90,.20)',
        grad: '#FF8A5C,#E8452C 60%,#B3180A',
        fonte: 'Outfit',
      },
    },
  ],
};
