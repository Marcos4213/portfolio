export default {
  slug: 'petshop',
  label: 'Pet Shop',
  icone: '🦴',
  nichoFoco: 'fotos, serviços e agendamento',

  variants: [
    {
      slug: '1',
      arquetipo: 'agenda',
      posicionamento: 'premium — spa e hotel para cães e gatos de apartamento',
      nome: 'Casa Lume Pet Spa',
      nomeCurto: 'Casa Lume',
      bairro: 'Vila Nova Conceição',
      cidade: 'São Paulo',
      fundado: 2016,
      tagline: 'Spa e hotel para quem trata o pet como membro da família',

      hero: {
        eyebrow: 'Vila Nova Conceição · Leva e traz incluso',
        titulo: 'Seu pet volta <em>cheiroso, calmo</em> e com foto no celular.',
        sub: 'Banho com hidratação importada, tosa na tesoura e hotel com câmera ao vivo. A gente busca em casa, cuida com calma e devolve no mesmo dia — com relatório do que foi feito.',
        ctaPrimario: 'Agendar banho',
        ctaSecundario: 'Ver preços',
        stats: [
          { valor: '1.900', label: 'pets atendidos' },
          { valor: '4,9', label: 'no Google' },
          { valor: '12', label: 'suítes de hotel' },
        ],
      },

      servicos: [
        { nome: 'Banho spa', desc: 'Shampoo e condicionador da linha profissional, secagem morna e escovação final.', preco: 'R$ 145', meta: '2h' },
        { nome: 'Tosa na tesoura', desc: 'Feita à mão, sem máquina no corpo. O desenho sai de acordo com o pelo do seu cão.', preco: 'R$ 190', meta: '2h30' },
        { nome: 'Hotel com câmera', desc: 'Suíte individual com cama elevada, duas saídas por dia e webcam liberada pro tutor.', preco: 'R$ 210', meta: 'por diária' },
        { nome: 'Creche day care', desc: 'Turma de até 6 cães, separada por porte, com playground coberto e soneca à tarde.', preco: 'R$ 95', meta: 'por dia' },
        { nome: 'Spa terapêutico', desc: 'Massagem relaxante e aromaterapia pra cão idoso ou com dor na coluna.', preco: 'R$ 160', meta: '50min' },
        { nome: 'Leva e traz', desc: 'Motorista próprio, caixa de transporte higienizada e cinto de segurança.', preco: 'R$ 40', meta: 'ida e volta' },
      ],

      agenda: {
        servicos: [
          { nome: 'Banho spa com hidratação', dur: '1h30', preco: 'R$ 145' },
          { nome: 'Tosa na tesoura', dur: '2h30', preco: 'R$ 190' },
          { nome: 'Banho + tosa higiênica', dur: '2h', preco: 'R$ 175' },
          { nome: 'Spa terapêutico (massagem)', dur: '50min', preco: 'R$ 160' },
          { nome: 'Banho de gato (sala exclusiva)', dur: '1h30', preco: 'R$ 160' },
          { nome: 'Tosa bebê para filhote', dur: '1h', preco: 'R$ 120' },
        ],
        profissionais: [
          { nome: 'Cláudia Feres', func: 'Groomer sênior', dias: 'Seg a sáb' },
          { nome: 'Wesley Prado', func: 'Tosador na tesoura', dias: 'Ter a sáb' },
          { nome: 'Aline Sayuri', func: 'Especialista em gatos', dias: 'Seg, qua e sex' },
          { nome: 'Diego Alencar', func: 'Motorista do leva e traz', dias: 'Seg a sáb' },
        ],
        horarios: ['08:00', '08:30', '09:00', '09:30', '10:00', '10:30', '11:00', '13:00', '13:30', '14:00', '14:30', '15:00', '15:30', '16:00', '16:30', '17:00'],
        politica: [
          'Atraso acima de 15 min vira encaixe no próximo horário livre do dia.',
          'Cancelamento com menos de 4h de antecedência entra como falta e ocupa a vaga.',
          'Cão com vacina atrasada é atendido só depois de mandar a carteirinha no WhatsApp.',
        ],
      },

      galeria: [
        { seed: 'golden-retriever-spa-bath-hydration', alt: 'Golden recebendo banho com hidratação na banheira do spa' },
        { seed: 'luxury-pet-hotel-suite-camera', alt: 'Suíte do hotel pet com cama elevada e câmera no canto' },
        { seed: 'cat-brushed-grooming-table-green', alt: 'Gato escovado sobre a mesa de tosa em ambiente verde' },
        { seed: 'small-dog-haircut-scissors-finish', alt: 'Tosa na tesoura finalizando o pelo de um cão pequeno' },
        { seed: 'pet-groomer-calm-hands-dog-towel', alt: 'Profissional secando o cão com toalha, sem contenção forçada' },
        { seed: 'pet-taxi-van-safe-transport', alt: 'Van do leva e traz com caixa de transporte presa ao cinto' },
      ],

      depoimentos: [
        { nome: 'Renata Salles', papel: 'tutora da Nina, poodle de 4 anos', nota: 5, texto: 'A Nina tem medo de secador e aqui resolvem com toalha e paciência. Chega em casa dormindo, não tremendo. Isso não tem preço.' },
        { nome: 'Eduardo Kimura', papel: 'tutor do Tofu, shih tzu', nota: 5, texto: 'Viajei dez dias e recebi vídeo todo dia às 19h. O Tofu voltou mais gordo e mais educado do que saiu.' },
        { nome: 'Marina Costa', papel: 'tutora da Lola, gata SRD', nota: 5, texto: 'Gato em pet shop normalmente é sofrimento. Aqui tem sala separada, sem cachorro latindo do lado. A Lola nem mia no carro na volta.' },
      ],

      pacotes: [],

      faq: [
        { q: 'Preciso agendar com quanta antecedência?', a: 'Banho e tosa, um dia antes já resolve. Hotel em feriado e dezembro, sugiro duas semanas — são só 12 suítes e enchem rápido.' },
        { q: 'Vocês atendem gato?', a: 'Sim, e em sala exclusiva, com horário separado dos cães. Nada de gato esperando na recepção com cachorro passando na frente.' },
        { q: 'O leva e traz é sempre incluso?', a: 'É um serviço à parte, R$ 40 ida e volta dentro de 6 km. Acima disso a gente combina pelo WhatsApp antes de confirmar.' },
        { q: 'Como funciona a câmera do hotel?', a: 'Você recebe um link no primeiro dia e acompanha ao vivo das 8h às 20h. Fora desse horário mandamos o resumo em vídeo.' },
      ],

      contato: {
        whatsapp: '5511997401228',
        telefone: '(11) 3044-7128',
        endereco: 'Rua Domingos Fernandes, 480 — Vila Nova Conceição, São Paulo/SP',
        horario: 'Seg a sáb, 7h30 às 20h · Dom, 8h às 16h',
        instagram: '@casalumepet',
        maps: 'https://maps.google.com/?q=Rua+Domingos+Fernandes+Vila+Nova+Conceicao+Sao+Paulo',
      },

      seo: {
        title: 'Casa Lume Pet Spa — Banho, tosa e hotel com câmera na Vila Nova Conceição',
        description: 'Spa, creche e hotel pet com câmera ao vivo, leva e traz e agendamento por WhatsApp na Vila Nova Conceição, São Paulo.',
      },

      tema: {
        accent: '#0C6B4F', accentDark: '#084A37',
        glow: 'rgba(12,107,79,.30)', glow2: 'rgba(212,175,55,.22)',
        grad: '#0C6B4F,#2FB98A 55%,#E3C069',
        fonte: 'Fraunces',
      },
    },

    {
      slug: '2',
      arquetipo: 'loja',
      posicionamento: 'popular de bairro — banho e tosa acessível, atendimento de confiança',
      nome: 'Amigo Fiel Pet Shop',
      nomeCurto: 'Amigo Fiel',
      bairro: 'Vila Ré',
      cidade: 'São Paulo',
      fundado: 2009,
      tagline: 'Preço de bairro, cuidado de quem conhece seu cachorro pelo nome',

      hero: {
        eyebrow: 'Vila Ré · Busca e entrega de ração grátis',
        titulo: 'Banho e tosa <em>sem susto</em> e sem estourar o orçamento.',
        sub: 'O Zeca já sabe qual cachorro late antes de abrir a porta. Banho a partir de R$ 55, tosa na máquina R$ 75, e a gente busca e devolve seu pet em casa no mesmo dia.',
        ctaPrimario: 'Agendar pelo WhatsApp',
        ctaSecundario: 'Tabela de preços',
        stats: [
          { valor: '14', label: 'anos no bairro' },
          { valor: '2.800', label: 'pets atendidos' },
          { valor: 'R$ 55', label: 'banho a partir de' },
        ],
      },

      servicos: [
        { nome: 'Banho', desc: 'Shampoo neutro, secagem completa e perfume no final. Porte pequeno e médio.', preco: 'R$ 55', meta: '1h' },
        { nome: 'Banho e tosa máquina', desc: 'Tosa padrão na máquina, com acabamento nas patas e na carinha.', preco: 'R$ 75', meta: '1h30' },
        { nome: 'Tosa higiênica', desc: 'Só a região íntima, patinhas e focinho. Aquele reforço entre um banho e outro.', preco: 'R$ 45', meta: '40min' },
        { nome: 'Unha e ouvido', desc: 'Corte de unha e limpeza de ouvido com produto próprio, sem sedativo nenhum.', preco: 'R$ 25', meta: '20min' },
        { nome: 'Busca e entrega', desc: 'Passo na sua casa e devolvo o pet lavado. Agendou até 10h, volta no mesmo dia.', preco: 'R$ 20', meta: 'por trecho' },
        { nome: 'Ração a granel', desc: 'Golden, Premier e guabi por quilo. Traz o pote que a gente completa.', preco: 'a partir de R$ 14', meta: 'o quilo' },
      ],

      loja: {
        banner: {
          selo: 'Semana do bairro',
          titulo: 'Ração de 15 kg com R$ 40 de desconto',
          sub: 'Golden, Premier e Quatree até domingo, ou enquanto durar o estoque da prateleira.',
          cta: 'Ver ofertas',
        },
        beneficios: [
          { icone: '🛵', titulo: 'Entrega em 2h', desc: 'Motoboy próprio até 3 km da loja, sem taxa acima de R$ 80.' },
          { icone: '🐕', titulo: 'Busca e leva o pet', desc: 'R$ 20 por trecho na Vila Ré e no Jardim Três Marias.' },
          { icone: '💳', titulo: 'Pix e cartão', desc: 'Acima de R$ 100 divide em duas vezes sem juros.' },
        ],
        categorias: [
          { id: 'racoes', nome: 'Rações', icone: '🥣', qtd: 38 },
          { id: 'higiene', nome: 'Higiene', icone: '🧴', qtd: 26 },
          { id: 'brinquedos', nome: 'Brinquedos', icone: '🎾', qtd: 31 },
          { id: 'camas', nome: 'Camas', icone: '🛏️', qtd: 14 },
          { id: 'farmacia', nome: 'Farmácia', icone: '💊', qtd: 19 },
        ],
        produtos: [
          {
            nome: 'Ração Golden Adulto Frango 15 kg',
            cat: 'racoes',
            preco: 'R$ 219,90',
            de: 'R$ 259,90',
            desc: 'A que mais sai aqui. Serve cão de 1 a 7 anos, porte médio.',
            badge: 'Mais vendido',
            imagem: 'dog-food-bag-chicken-15kg',
          },
          {
            nome: 'Ração Premier Filhotes Porte Pequeno 10,1 kg',
            cat: 'racoes',
            preco: 'R$ 289,90',
            desc: 'Grão pequeno pra filhote de até 10 kg, com cálcio pra osso em formação.',
            imagem: 'puppy-food-bag-small-breed',
          },
          {
            nome: 'Ração Quatree Life Gatos Castrados 10,1 kg',
            cat: 'racoes',
            preco: 'R$ 199,90',
            desc: 'Controle de peso e menos bola de pelo. Gato castrado come menos e vive mais.',
            imagem: 'cat-food-bag-light-formula',
          },
          {
            nome: 'Tapete higiênico Super Sec 30 unidades',
            cat: 'higiene',
            preco: 'R$ 44,90',
            desc: '60x60 cm, cinco camadas. Não vaza no piso nem deixa cheiro.',
            imagem: 'puppy-training-pads-stack',
          },
          {
            nome: 'Shampoo Neutro Pet Clean 500 ml',
            cat: 'higiene',
            preco: 'R$ 32,90',
            de: 'R$ 39,90',
            desc: 'Serve cachorro e gato. Rende uns quatro banhos de porte médio.',
            imagem: 'pet-shampoo-bottle-neutral',
          },
          {
            nome: 'Mordedor de corda trançada',
            cat: 'brinquedos',
            preco: 'R$ 24,90',
            desc: 'Algodão cru, 30 cm. Segura filhote em fase de morder móvel.',
            imagem: 'braided-rope-dog-toy',
          },
          {
            nome: 'Bola com guizo — pacote 3',
            cat: 'brinquedos',
            preco: 'R$ 19,90',
            desc: 'Borracha atóxica, três tamanhos. Some embaixo do sofá em um dia.',
            imagem: 'squeaky-balls-colorful-set',
          },
          {
            nome: 'Cama redonda de pelúcia M',
            cat: 'camas',
            preco: 'R$ 139,90',
            de: 'R$ 189,90',
            desc: '60 cm de diâmetro, capa removível pra lavar na máquina.',
            badge: '-25%',
            imagem: 'round-plush-pet-bed-beige',
          },
          {
            nome: 'Bravecto comprimido 10 a 20 kg',
            cat: 'farmacia',
            preco: 'R$ 189,90',
            desc: 'Doze semanas de proteção contra pulga e carrapato. Uma dose só.',
            imagem: 'flea-tick-chewable-tablet-box',
          },
          {
            nome: 'Coleira Seresto cães médios',
            cat: 'farmacia',
            preco: 'R$ 249,90',
            desc: 'Oito meses no pescoço, à prova de banho. Pra quem esquece de pingar.',
            imagem: 'antiparasitic-dog-collar-green',
          },
        ],
        colecao: {
          titulo: 'Kit filhote de primeira semana',
          sub: 'Ração 3 kg, tapete, mordedor e shampoo por R$ 179,90.',
          cta: 'Montar meu kit',
          imagem: 'puppy-starter-kit-flatlay',
        },
      },

      galeria: [
        { seed: 'small-pet-shop-neighborhood-counter', alt: 'Balcão do pet shop de bairro com ração e brinquedos' },
        { seed: 'poodle-bath-tub-orange-wall', alt: 'Poodle tomando banho em banheira com parede laranja' },
        { seed: 'dog-haircut-machine-closeup-terracotta', alt: 'Tosa na máquina sendo feita em um cão de pelo curto' },
        { seed: 'happy-mixed-breed-dog-towel-dry', alt: 'Cão SRD secado com toalha, abanando o rabo' },
        { seed: 'pet-shop-owner-holding-dog-smile', alt: 'Dono do pet shop segurando um cão no colo na porta da loja' },
      ],

      depoimentos: [
        { nome: 'Sandra Aparecida', papel: 'tutora do Bob, vira-lata caramelo', nota: 5, texto: 'Levo o Bob aqui desde filhote. Ele entra sozinho, vai direto pra banheira. Nunca vi ele tão à vontade em outro lugar.' },
        { nome: 'Cleber Nunes', papel: 'tutor do Thor, rottweiler', nota: 5, texto: 'Cachorro de 45 kg e eles atendem numa boa, sem cobrar absurdo. Cobraram R$ 110 no banho e tosa, e ficou bem feito.' },
        { nome: 'Dona Ivone Martins', papel: 'tutora da Mel, pinscher de 11 anos', nota: 5, texto: 'A Mel é velhinha e não gosta de secador. O Zeca seca na toalha, com calma. Isso é cuidado, não é só serviço.' },
      ],

      pacotes: [],

      faq: [
        { q: 'Qual o horário pra levar sem fila?', a: 'Antes das 10h é o melhor horário. Depois do almoço enche, e o pet pode esperar uma hora a mais na caixinha.' },
        { q: 'Cobra taxa por pelo embolado?', a: 'Se der pra desembaraçar, não cobro. Se tiver que tosar curto por causa de nó, aviso antes e combino o valor com você.' },
        { q: 'Vocês atendem cachorro bravo?', a: 'Atendo, mas com focinheira e sem dono por perto, que atrapalha mais que ajuda. Se for muito agressivo, prefiro indicar o veterinário parceiro.' },
        { q: 'Dá pra pagar no cartão?', a: 'Cartão, Pix e dinheiro. Acima de R$ 100 dá pra dividir em duas vezes sem juros no cartão.' },
      ],

      contato: {
        whatsapp: '5511995512884',
        telefone: '(11) 2541-7788',
        endereco: 'Rua Cavadas, 512 — Vila Ré, São Paulo/SP',
        horario: 'Seg a sáb, 8h às 19h · Dom, 8h às 13h',
        instagram: '@amigofielvilare',
        maps: 'https://maps.google.com/?q=Rua+Cavadas+Vila+Re+Sao+Paulo',
      },

      seo: {
        title: 'Amigo Fiel Pet Shop — Banho e tosa barato na Vila Ré',
        description: 'Banho a partir de R$ 55, tosa R$ 75 e busca e entrega no mesmo dia. Pet shop de bairro na Vila Ré, zona leste de São Paulo.',
      },

      tema: {
        accent: '#D9622B', accentDark: '#A8431A',
        glow: 'rgba(217,98,43,.28)', glow2: 'rgba(255,183,94,.20)',
        grad: '#D9622B,#F0913F 55%,#FFD9A0',
        fonte: 'Nunito',
      },
    },

    {
      slug: '3',
      arquetipo: 'servicos',
      posicionamento: 'creche e escola de comportamento — adestramento positivo',
      nome: 'Escola Matilha',
      nomeCurto: 'Matilha',
      bairro: 'Vila Pompeia',
      cidade: 'São Paulo',
      fundado: 2018,
      tagline: 'Creche, adestramento e comportamento pra cão que não pode ficar sozinho',

      hero: {
        eyebrow: 'Vila Pompeia · Turmas de até 8 cães',
        titulo: 'Cão cansado é cão <em>sem problema</em>.',
        sub: 'Creche com playground, adestramento positivo e acompanhamento de comportamento. No fim do dia você recebe relatório com foto e vídeo — e um cachorro que dorme até amanhã.',
        ctaPrimario: 'Marcar avaliação',
        ctaSecundario: 'Conhecer a creche',
        stats: [
          { valor: '8', label: 'cães por turma' },
          { valor: '320', label: 'famílias atendidas' },
          { valor: '4,9', label: 'no Google' },
        ],
      },

      servicos: [
        { nome: 'Creche diurna', desc: 'Turma por porte e energia, dois educadores e playground de 180 m². Inclui uma refeição.', preco: 'R$ 89', meta: 'por dia' },
        { nome: 'Adestramento individual', desc: 'Aula na escola ou na sua casa, focada no que você precisa: passeio, chamado, ansiedade.', preco: 'R$ 160', meta: '1h' },
        { nome: 'Turma de filhotes', desc: 'Socialização com outros cães e pessoas, em grupo de até 6, a partir de 3 meses.', preco: 'R$ 110', meta: 'por aula' },
        { nome: 'Avaliação comportamental', desc: 'Teste de temperamento, conversa com a família e plano de trabalho por escrito.', preco: 'R$ 180', meta: '1h30' },
        { nome: 'Hospedagem com treino', desc: 'Fica internado e mantém a rotina de comandos. Diária com dois passeios guiados.', preco: 'R$ 190', meta: 'por diária' },
        { nome: 'Visita em casa', desc: 'Adestrador vai até você pra resolver latido, xixi fora do lugar e destruição de móvel.', preco: 'R$ 250', meta: '1h30' },
      ],

      servicosPagina: {
        tabela: [
          { nome: 'Creche diária', desc: 'Dia inteiro, duas refeições e dois descansos guiados', preco: 'R$ 89', dur: '8h' },
          { nome: 'Meia diária de creche', desc: 'Manhã ou tarde, pra cão que ainda está se adaptando', preco: 'R$ 55', dur: '4h' },
          { nome: 'Adestramento individual', desc: 'Aula focada em um objetivo combinado antes', preco: 'R$ 160', dur: '1h' },
          { nome: 'Turma de filhotes', desc: 'Socialização com cães e pessoas, grupo de até 6', preco: 'R$ 110', dur: '50min' },
          { nome: 'Avaliação comportamental', desc: 'Teste de temperamento e plano escrito pra família', preco: 'R$ 180', dur: '1h30' },
          { nome: 'Passeio guiado', desc: 'Uma hora de rua com adestrador, em dupla de cães', preco: 'R$ 45', dur: '40min' },
          { nome: 'Hospedagem com treino', desc: 'Diária com dois passeios e rotina de comandos mantida', preco: 'R$ 190', dur: 'por diária' },
          { nome: 'Visita em casa', desc: 'Adestrador na sua casa pra latido, xixi e destruição', preco: 'R$ 250', dur: '1h30' },
        ],
        combos: [
          {
            nome: 'Pacote mensal de creche',
            preco: 'R$ 790',
            itens: ['12 diárias no mês', 'Relatório diário com foto', 'Avaliação comportamental inclusa', 'Vale para até 2 cães da mesma casa'],
          },
          {
            nome: 'Pacote filhote',
            preco: 'R$ 690',
            itens: ['4 aulas de socialização', 'Avaliação comportamental', 'Orientação de rotina em casa', 'Carteirinha de vacina conferida'],
          },
        ],
        equipe: [
          { nome: 'Amanda Rissi', func: 'Adestradora chefe', esp: 'Reatividade e ansiedade de separação', dias: 'Seg a sáb' },
          { nome: 'Caio Bentivegna', func: 'Educador de creche', esp: 'Turmas de porte grande e energia alta', dias: 'Seg a sex' },
          { nome: 'Juliana Okabe', func: 'Adestradora', esp: 'Filhotes e socialização inicial', dias: 'Ter a sáb' },
          { nome: 'Rafa Domingues', func: 'Comportamentalista', esp: 'Visitas em casa e casos de medo', dias: 'Qua e sex' },
        ],
        antesDepois: [
          { titulo: 'Passeio sem puxar', antes: 'dog-pulling-leash-strain', depois: 'dog-walking-loose-leash-calm' },
          { titulo: 'Sofá destruído em casa', antes: 'torn-sofa-chewed-fabric', depois: 'dog-resting-own-bed-calm' },
          { titulo: 'Latido pra visita', antes: 'dog-barking-at-door-stranger', depois: 'dog-greeting-guest-relaxed' },
        ],
      },

      galeria: [
        { seed: 'dog-daycare-playground-group-play', alt: 'Cães brincando no playground coberto da creche' },
        { seed: 'positive-reinforcement-training-clicker', alt: 'Adestradora marcando comportamento correto com clicker' },
        { seed: 'puppy-socialization-class-teal', alt: 'Turma de filhotes em aula de socialização' },
        { seed: 'dog-training-obstacle-agility-indoor', alt: 'Cão passando por obstáculo de agility na área coberta' },
        { seed: 'tired-dog-napping-after-daycare', alt: 'Cão dormindo cansado depois do dia na creche' },
        { seed: 'trainer-home-visit-living-room', alt: 'Adestrador em visita domiciliar orientando a família' },
      ],

      depoimentos: [
        { nome: 'Paula Ferraz', papel: 'tutora do Bento, border collie de 2 anos', nota: 5, texto: 'O Bento destruía o sofá em duas horas sozinho. Três meses de creche e adestramento e hoje ele deita na cama dele quando eu saio.' },
        { nome: 'Thiago Andrade', papel: 'tutor da Kiara, husky', nota: 5, texto: 'Husky puxando na guia era meu pesadelo. Aula individual resolveu em cinco encontros, sem enforcador, sem gritar com o cachorro.' },
        { nome: 'Luciana Prado', papel: 'tutora do Simba, SRD resgatado', nota: 5, texto: 'Adotei um cão que latia pra tudo. A avaliação foi honesta: me disseram o que dava e o que não dava. Hoje ele passeia na rua sem rosnar.' },
      ],

      pacotes: [],

      faq: [
        { q: 'Que método vocês usam?', a: 'Reforço positivo, com clicker e petisco. Não usamos enforcador, coleira de choque nem contenção forçada. Se o cão tem medo, a gente trabalha dessensibilização, não correção.' },
        { q: 'Quais vacinas meu cão precisa pra entrar?', a: 'V8 ou V10, antirrábica e tosse dos canis, todas em dia. Filhote entra uma semana depois da última dose. Pedimos a carteirinha na primeira visita.' },
        { q: 'E se meu cão for reativo com outros?', a: 'A avaliação define isso. Cão reativo pode entrar em horário reduzido, com turma menor ou só em aula individual. Nunca colocamos ele numa turma cheia pra "aprender na marra".' },
        { q: 'Preciso levar todos os dias?', a: 'Não. Tem gente que traz duas vezes por semana, tem quem traga cinco. O plano de comportamento é montado conforme o seu objetivo e a sua rotina.' },
      ],

      contato: {
        whatsapp: '5511993388017',
        telefone: '(11) 3862-9944',
        endereco: 'Rua Clélia, 1.064 — Vila Pompeia, São Paulo/SP',
        horario: 'Seg a sex, 7h às 19h · Sáb, 8h às 14h',
        instagram: '@escolamatilha',
        maps: 'https://maps.google.com/?q=Rua+Clelia+Vila+Pompeia+Sao+Paulo',
      },

      seo: {
        title: 'Escola Matilha — Creche e adestramento positivo na Vila Pompeia',
        description: 'Creche diurna, adestramento com reforço positivo e avaliação comportamental para cães na Vila Pompeia, São Paulo. Turmas de até 8 cães.',
      },

      tema: {
        accent: '#0F5E6E', accentDark: '#0A424E',
        glow: 'rgba(15,94,110,.30)', glow2: 'rgba(56,178,172,.22)',
        grad: '#0F5E6E,#2E9AA6 55%,#8FE0DA',
        fonte: 'Manrope',
      },
    },
  ],
};
