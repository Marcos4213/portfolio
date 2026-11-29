export default {
  slug: 'moveis',
  label: 'Móveis & Colchões',
  icone: '🛋️',
  nichoFoco: 'vitrine de produtos',

  variants: [
    {
      slug: '1',
      arquetipo: 'loja',
      posicionamento: 'design autoral premium',
      nome: 'Casa Terracota',
      nomeCurto: 'Terracota',
      bairro: 'Vila Madalena',
      cidade: 'São Paulo',
      fundado: 2011,
      tagline: 'Móvel de madeira maciça feito pra ficar na família',

      hero: {
        eyebrow: 'Vila Madalena · Peças autorais e sob encomenda',
        titulo: 'Móvel de madeira maciça que <em>envelhece bonito</em>.',
        sub: 'Peças desenhadas aqui, executadas por marceneiros daqui. Trabalhamos com cumaru, freijó e jequitibá de manejo certificado. Cada móvel sai com o nome de quem fez e o ano de fabricação gravado embaixo.',
        ctaPrimario: 'Ver a coleção',
        ctaSecundario: 'Agendar visita ao ateliê',
        stats: [
          { valor: '15', label: 'anos de ateliê' },
          { valor: 'R$ 4.200', label: 'peça inicial' },
          { valor: '45 dias', label: 'pra produzir' },
        ],
      },

      produtos: [
        { nome: 'Mesa de jantar Ipê', desc: 'Tampo maciço de 5 cm em freijó, com veio corrido e acabamento em cera natural. Seis lugares.', preco: 'R$ 12.400', meta: '1,90 m' },
        { nome: 'Poltrona Sertão', desc: 'Estrutura de cumaru e assento em couro legítimo curtido a vegetal. Costura feita à mão.', preco: 'R$ 5.680', meta: 'unidade' },
        { nome: 'Aparador Beira', desc: 'Três portas com puxador de latão escovado e fundo em palhinha natural.', preco: 'R$ 7.900', meta: '1,60 m' },
        { nome: 'Cama Plataforma', desc: 'Base baixa em madeira maciça, sem estrado de metal e sem barulho. Cabeceira estofada opcional.', preco: 'R$ 9.300', meta: 'casal' },
        { nome: 'Banco Tronco', desc: 'Peça única, torneada a partir de um único bloco. Nenhum sai igual ao outro.', preco: 'R$ 2.890', meta: 'peça única' },
        { nome: 'Estante Alvenaria', desc: 'Modular de 2,20 m com nichos assimétricos, fixada na parede sem pés.', preco: 'R$ 8.150', meta: 'módulo' },
      ],

      loja: {
        banner: {
          selo: 'Coleção 2026',
          titulo: 'Sala montada com madeira de verdade',
          sub: 'Sofá, aparador e luminária da mesma família de madeira. Sai daqui montado, no prazo combinado.',
          cta: 'Ver a coleção',
        },
        beneficios: [
          { icone: '🚚', titulo: 'Frete incluso em SP e ABC', desc: 'Acima de R$ 5 mil a entrega vai por nossa conta, com dia marcado.' },
          { icone: '🔧', titulo: 'Montagem no lugar', desc: 'Nossa equipe monta, nivela e limpa antes de sair. Você só escolhe o canto.' },
          { icone: '🪵', titulo: '10 anos de estrutura', desc: 'Garantia na madeira e na junção. Documento de manejo vem junto na nota.' },
        ],
        categorias: [
          { id: 'sala', nome: 'Sala', icone: '🛋️', qtd: 14 },
          { id: 'jantar', nome: 'Jantar', icone: '🍽️', qtd: 9 },
          { id: 'quarto', nome: 'Quarto', icone: '🛏️', qtd: 7 },
          { id: 'iluminacao', nome: 'Iluminação', icone: '💡', qtd: 6 },
          { id: 'decoracao', nome: 'Decoração', icone: '🪞', qtd: 11 },
        ],
        produtos: [
          {
            nome: 'Sofá Cumeeira 3 lugares',
            cat: 'sala',
            preco: 'R$ 9.800',
            de: 'R$ 11.200',
            desc: 'Estrutura de cumaru, assento em linho grosso e braço reto. Desmonta pra subir escada.',
            badge: 'Mais vendido',
            imagem: 'solid-wood-frame-linen-sofa-warm',
          },
          {
            nome: 'Poltrona Sertão',
            cat: 'sala',
            preco: 'R$ 5.680',
            desc: 'Cumaru maciço com couro curtido a vegetal. Costura à mão, sem grampo aparente.',
            badge: 'Novo',
            imagem: 'handmade-leather-armchair-cumaru-frame',
          },
          {
            nome: 'Mesa de jantar Ipê',
            cat: 'jantar',
            preco: 'R$ 12.400',
            desc: 'Tampo de 5 cm em freijó com veio corrido. Seis lugares, sobra espaço pra travessa.',
            imagem: 'solid-wood-dining-table-terracotta-atelier',
          },
          {
            nome: 'Cadeira Tronco',
            cat: 'jantar',
            preco: 'R$ 1.190',
            desc: 'Assento levemente curvado, encosto em palhinha trançada à mão. Preço por unidade.',
            imagem: 'wooden-dining-chair-woven-rattan-seat',
          },
          {
            nome: 'Aparador Beira',
            cat: 'sala',
            preco: 'R$ 7.900',
            de: 'R$ 8.900',
            desc: 'Três portas com puxador de latão escovado e fundo em palhinha natural.',
            imagem: 'brass-handle-wooden-sideboard-detail',
          },
          {
            nome: 'Buffet Oratório',
            cat: 'sala',
            preco: 'R$ 8.450',
            desc: 'Duas gavetas forradas em feltro e nicho central pra garrafa. Fecha com ímã, sem batida.',
            imagem: 'mid-century-wood-buffet-felt-drawers',
          },
          {
            nome: 'Cama Plataforma casal',
            cat: 'quarto',
            preco: 'R$ 9.300',
            desc: 'Base baixa em madeira maciça, sem estrado de metal e sem barulho ao virar.',
            imagem: 'low-platform-wood-bed-master-bedroom',
          },
          {
            nome: 'Luminária Pilar',
            cat: 'iluminacao',
            preco: 'R$ 1.480',
            desc: 'Pendente de latão com cúpula em linho cru. Fio de 1,5 m, soquete E27.',
            imagem: 'brass-pendant-lamp-linen-shade-warm',
          },
          {
            nome: 'Banco Tronco',
            cat: 'decoracao',
            preco: 'R$ 2.890',
            desc: 'Torneado de um único bloco. Serve de banco, mesa de canto ou base de vaso.',
            badge: 'Peça única',
            imagem: 'turned-solid-wood-stool-sculptural',
          },
          {
            nome: 'Espelho Arco Jequitibá',
            cat: 'decoracao',
            preco: 'R$ 2.240',
            desc: 'Moldura em arco de 1,10 m com jequitibá e vidro bisotê. Fixa na parede.',
            imagem: 'arched-wood-framed-mirror-hallway',
          },
        ],
        colecao: {
          titulo: 'Kit sala completa',
          sub: 'Sofá Cumeeira, aparador Beira e luminária Pilar com 15% de desconto no conjunto.',
          cta: 'Montar minha sala',
          imagem: 'warm-minimal-furniture-showroom-sand-walls',
        },
      },

      galeria: [
        { seed: 'solid-wood-dining-table-terracotta-atelier', alt: 'Mesa de jantar em madeira maciça no ateliê com parede terracota' },
        { seed: 'handmade-leather-armchair-cumaru-frame', alt: 'Poltrona de couro com estrutura de madeira cumaru' },
        { seed: 'carpenter-hands-sanding-solid-wood-plank', alt: 'Marceneiro lixando tampo de madeira maciça à mão' },
        { seed: 'warm-minimal-furniture-showroom-sand-walls', alt: 'Showroom de móveis com paredes cor de areia e luz quente' },
        { seed: 'brass-handle-wooden-sideboard-detail', alt: 'Detalhe do puxador de latão no aparador de madeira' },
        { seed: 'stacked-hardwood-boards-woodshop', alt: 'Tábuas de madeira de lei empilhadas na oficina' },
      ],

      depoimentos: [
        { nome: 'Beatriz Salomão', papel: 'arquiteta, cliente desde 2019', nota: 5, texto: 'Especifico a Terracota em três projetos por ano. Entrega no prazo, acabamento impecável e nunca tive que voltar pra corrigir nada.' },
        { nome: 'Eduardo Kimura', papel: 'comprou a mesa de jantar em 2022', nota: 5, texto: 'A mesa chegou com o nome do marceneiro gravado embaixo. Meu filho tem 6 anos e já sabe quem fez. Isso não se compra em loja de shopping.' },
        { nome: 'Luciana Reis', papel: 'moradora da Vila Madalena', nota: 5, texto: 'Passei um ano namorando o aparador antes de comprar. Nunca me empurraram nada. Quando fechei, parcelaram em 10x sem juros e entregaram montado.' },
      ],

      pacotes: [],

      faq: [
        { q: 'A madeira é de origem legal?', a: 'Toda peça vem com documento de manejo certificado e nota fiscal com a espécie descrita. Se você quiser, mostramos o fornecedor e a guia do IBAMA antes de fechar.' },
        { q: 'Quanto tempo demora uma peça sob encomenda?', a: 'Entre 45 e 60 dias, dependendo da peça e da fila do ateliê. A gente dá a data na assinatura do pedido e avisa por WhatsApp em cada etapa.' },
        { q: 'Vocês entregam e montam?', a: 'Entregamos e montamos em São Paulo e ABC, incluso no valor acima de R$ 5 mil. Fora da região, cotamos o frete com transportadora especializada em móvel.' },
        { q: 'Dá pra ver as peças pessoalmente?', a: 'Sim, o ateliê fica aberto de terça a sábado com visita marcada. Você vê a peça pronta, toca na madeira e conversa direto com quem desenha.' },
      ],

      contato: {
        whatsapp: '5511943772610',
        telefone: '(11) 3814-6620',
        endereco: 'Rua Fradique Coutinho, 1.092 — Vila Madalena, São Paulo/SP',
        horario: 'Ter a sáb, 10h às 19h · Visita com hora marcada',
        instagram: '@casaterracota.atelie',
        maps: 'https://maps.google.com/?q=Rua+Fradique+Coutinho+Vila+Madalena+Sao+Paulo',
      },

      seo: {
        title: 'Casa Terracota — Móveis autorais em madeira maciça na Vila Madalena',
        description: 'Móveis de madeira maciça desenhados e produzidos no nosso ateliê na Vila Madalena. Mesas, poltronas e estantes sob encomenda com entrega em São Paulo.',
      },

      tema: {
        accent: '#B4552D', accentDark: '#7E3A1D',
        glow: 'rgba(180,85,45,.26)', glow2: 'rgba(214,190,152,.22)',
        grad: '#E4B98E,#C1713F 60%,#7E3A1D',
        fonte: 'Fraunces',
      },
    },

    {
      slug: '2',
      arquetipo: 'loja',
      posicionamento: 'colchões e descanso',
      nome: 'Nuvem Azul Colchões',
      nomeCurto: 'Nuvem Azul',
      bairro: 'Tatuapé',
      cidade: 'São Paulo',
      fundado: 2016,
      tagline: 'Você deita, testa e só compra se dormir bem',

      hero: {
        eyebrow: 'Tatuapé · Teste os colchões antes de comprar',
        titulo: 'Colchão bom é o que você <em>testa deitado</em>.',
        sub: 'Temos 14 modelos montados na loja pra você deitar de verdade, de lado, de barriga pra cima, com travesseiro e tudo. Se em 90 noites não dormir melhor, a gente troca. Sem taxa e sem discussão.',
        ctaPrimario: 'Agendar teste na loja',
        ctaSecundario: 'Ver modelos e preços',
        stats: [
          { valor: '14', label: 'modelos pra deitar' },
          { valor: '90', label: 'noites de teste' },
          { valor: '4,8', label: 'no Google' },
        ],
      },

      produtos: [
        { nome: 'Colchão Molas Ensacadas', desc: 'Cada mola trabalha sozinha, então quem se mexe não acorda o outro. Pillow top de 4 cm.', preco: 'R$ 2.690', meta: 'casal' },
        { nome: 'Colchão Espuma D33', desc: 'Firme, sem afundar no meio. O mais vendido pra quem tem dor nas costas.', preco: 'R$ 1.490', meta: 'casal' },
        { nome: 'Cama Box Baú', desc: 'Colchão mais base com baú de 30 cm pra guardar roupa de cama. Montamos na sua casa.', preco: 'R$ 3.280', meta: 'casal' },
        { nome: 'Travesseiro Cervical', desc: 'Espuma de toque macio com curva de pescoço. Escolha pela altura que você dorme.', preco: 'R$ 189', meta: 'unidade' },
        { nome: 'Protetor Impermeável', desc: 'Capa com elástico que segura suor e líquido sem abafar. Lavável na máquina.', preco: 'R$ 129', meta: 'casal' },
        { nome: 'Colchão Solteiro Infantil', desc: 'Dureza média, tecido antialérgico e cantos arredondados pra quarto de criança.', preco: 'R$ 890', meta: 'solteiro' },
      ],

      loja: {
        banner: {
          selo: 'Teste de 90 noites',
          titulo: 'Dorme 90 noites. Não gostou, a gente troca.',
          sub: 'Você leva, testa em casa e só decide depois. A troca inclui buscar o colchão antigo.',
          cta: 'Escolher meu colchão',
        },
        beneficios: [
          { icone: '🚚', titulo: 'Entrega em 5 dias', desc: 'São Paulo e ABC, com montagem da cama box e janela de 3 horas.' },
          { icone: '🌙', titulo: '90 noites de teste', desc: 'Troca por outro modelo de valor igual ou maior, pagando só a diferença.' },
          { icone: '🛡️', titulo: 'Garantia de 10 anos', desc: 'Contra afundamento de espuma e defeito de mola. Escrita na nota.' },
        ],
        categorias: [
          { id: 'queen', nome: 'Queen', icone: '🛏️', qtd: 9 },
          { id: 'king', nome: 'King', icone: '👑', qtd: 6 },
          { id: 'solteiro', nome: 'Solteiro', icone: '🧒', qtd: 7 },
          { id: 'firmes', nome: 'Mais firmes', icone: '💪', qtd: 5 },
          { id: 'camas', nome: 'Camas e bases', icone: '🧱', qtd: 8 },
          { id: 'acessorios', nome: 'Acessórios', icone: '🧺', qtd: 24 },
        ],
        produtos: [
          {
            nome: 'Colchão Molas Ensacadas Queen',
            cat: 'queen',
            preco: 'R$ 3.490',
            de: 'R$ 4.190',
            desc: 'Pillow top de 4 cm e 1.024 molas ensacadas. Não balança quando o outro vira.',
            badge: 'Mais vendido',
            imagem: 'pocket-spring-mattress-queen-showroom',
          },
          {
            nome: 'Colchão Molas Ensacadas King',
            cat: 'king',
            preco: 'R$ 4.290',
            de: 'R$ 5.100',
            desc: 'Mesma construção da queen em 1,93 m de largura. Cabe casal que dorme aberto.',
            imagem: 'king-size-pocket-spring-mattress-bedroom',
          },
          {
            nome: 'Colchão Espuma D33 Firme Queen',
            cat: 'firmes',
            preco: 'R$ 1.890',
            desc: 'Firme de verdade, sem afundar no meio. Indicado pra quem tem dor lombar.',
            badge: 'Melhor custo',
            imagem: 'firm-foam-mattress-queen-plain-bedroom',
          },
          {
            nome: 'Colchão Solteiro Molas',
            cat: 'solteiro',
            preco: 'R$ 1.290',
            desc: 'Molas bonnel com pillow fino. Serve bem quarto de hóspede e cama de solteiro adulto.',
            imagem: 'single-bonnell-spring-mattress-guest-room',
          },
          {
            nome: 'Colchão Solteiro Infantil D28',
            cat: 'solteiro',
            preco: 'R$ 890',
            desc: 'Dureza média, tecido antialérgico e cantos arredondados pra quarto de criança.',
            imagem: 'kids-single-mattress-rounded-corner-bed',
          },
          {
            nome: 'Cama Box Baú Queen',
            cat: 'camas',
            preco: 'R$ 3.280',
            desc: 'Base com baú de 30 cm pra guardar roupa de cama. Montamos no seu quarto.',
            imagem: 'bed-base-storage-drawer-open',
          },
          {
            nome: 'Base Box King',
            cat: 'camas',
            preco: 'R$ 1.980',
            desc: 'Base sem baú, com pé de 10 cm pra passar aspirador embaixo. Estrutura de madeira.',
            imagem: 'king-bed-base-wooden-frame-minimal',
          },
          {
            nome: 'Travesseiro Cervical Altura Média',
            cat: 'acessorios',
            preco: 'R$ 189',
            desc: 'Espuma de toque macio com curva de pescoço. Tem versão alta pra quem dorme de lado.',
            imagem: 'cervical-memory-foam-pillow-closeup',
          },
          {
            nome: 'Protetor Impermeável Queen',
            cat: 'acessorios',
            preco: 'R$ 129',
            desc: 'Capa com elástico que segura suor e líquido sem abafar. Lava na máquina.',
            imagem: 'waterproof-mattress-protector-elastic-cover',
          },
          {
            nome: 'Jogo de Cama Percal 200 fios',
            cat: 'acessorios',
            preco: 'R$ 279',
            desc: 'Quatro peças em percal 200 fios, queen. Fica macio na terceira lavagem, não na primeira.',
            badge: 'Novo',
            imagem: 'percale-sheet-set-navy-blue-folded',
          },
        ],
        colecao: {
          titulo: 'Kit casal montado',
          sub: 'Colchão queen + cama box baú + dois travesseiros cervicais com R$ 600 de desconto.',
          cta: 'Montar meu kit',
          imagem: 'couple-sleeping-peacefully-bedroom',
        },
      },

      galeria: [
        { seed: 'mattress-store-tester-lying-down', alt: 'Cliente deitada testando colchão na loja' },
        { seed: 'pocket-spring-mattress-cutaway-detail', alt: 'Corte de colchão mostrando as molas ensacadas' },
        { seed: 'navy-blue-lilac-bedroom-mattress', alt: 'Quarto com parede azul-noite e detalhes lilás' },
        { seed: 'bed-base-storage-drawer-open', alt: 'Cama box baú aberto mostrando o espaço interno' },
        { seed: 'couple-sleeping-peacefully-bedroom', alt: 'Casal dormindo tranquilo em colchão novo' },
        { seed: 'mattress-showroom-rows-models', alt: 'Fileira de colchões montados no showroom da loja' },
      ],

      depoimentos: [
        { nome: 'Sandra Yabuki', papel: 'professora, Tatuapé', nota: 5, texto: 'Deitei em cinco colchões e a vendedora não teve pressa nenhuma. Levei o de molas e minha lombar parou de reclamar na segunda semana.' },
        { nome: 'Wagner Lima', papel: 'motorista de aplicativo', nota: 5, texto: 'Cheguei às 19h50 achando que ia ser corrido. Fecharam, me deixaram testar e ainda montaram a cama box no mesmo dia.' },
        { nome: 'Débora e Rafael', papel: 'casaram em 2025', nota: 5, texto: 'A gente não sabia que dava pra testar o colchão deitado na loja. Saímos com o casal de molas e o travesseiro certo pra cada um.' },
      ],

      pacotes: [],

      faq: [
        { q: 'Como funciona o teste de 90 noites?', a: 'Você compra, dorme em casa por até 90 noites e, se não se adaptar, troca por outro modelo de valor igual ou maior, pagando só a diferença. A troca inclui a retirada do colchão antigo.' },
        { q: 'Posso deitar no colchão antes de comprar?', a: 'Pode e deve. Todos os 14 modelos estão montados. A gente deixa você deitar, virar, testar com o travesseiro que você usa e até ficar sozinho na sala por uns minutos.' },
        { q: 'Vocês entregam e montam?', a: 'Entregamos em São Paulo e ABC em até 5 dias úteis, com montagem da cama box inclusa. Agendamos por WhatsApp com janela de 3 horas.' },
        { q: 'Qual a garantia do colchão?', a: 'De 5 a 10 anos contra deformação da espuma e defeito de mola, dependendo do modelo. A garantia está escrita na nota, não só no folheto.' },
      ],

      contato: {
        whatsapp: '5511958221043',
        telefone: '(11) 2093-4478',
        endereco: 'Rua Serra de Bragança, 1.340 — Tatuapé, São Paulo/SP',
        horario: 'Seg a sex, 9h às 20h · Sáb, 9h às 18h · Dom, 10h às 15h',
        instagram: '@nuvemazulcolchoes',
        maps: 'https://maps.google.com/?q=Rua+Serra+de+Braganca+Tatuape+Sao+Paulo',
      },

      seo: {
        title: 'Nuvem Azul Colchões — Colchões e camas box no Tatuapé',
        description: 'Colchões de molas ensacadas e espuma D33 com teste de 90 noites, 14 modelos montados pra deitar na loja e entrega com montagem no Tatuapé, São Paulo.',
      },

      tema: {
        accent: '#6F5BD6', accentDark: '#232A5C',
        glow: 'rgba(111,91,214,.26)', glow2: 'rgba(178,166,255,.22)',
        grad: '#CFC6FF,#7B68EE 60%,#232A5C',
        fonte: 'Plus Jakarta Sans',
      },
    },

    {
      slug: '3',
      arquetipo: 'orcamento',
      posicionamento: 'planejados sob medida',
      nome: 'Casa Prumo',
      nomeCurto: 'Prumo',
      bairro: 'Jardim do Mar',
      cidade: 'São Bernardo do Campo',
      fundado: 2013,
      tagline: 'Projeto 3D antes de cortar a primeira chapa',

      hero: {
        eyebrow: 'Jardim do Mar · Projeto 3D gratuito e marcenaria própria',
        titulo: 'Seu ambiente planejado <em>no milímetro</em>, sem surpresa no fim.',
        sub: 'A gente mede, desenha em 3D e você aprova cada porta e gaveta antes de qualquer corte. Marcenaria própria no ABC, MDF de 18 mm e ferragem com 10 anos de garantia. O prazo que assinamos é o prazo que entregamos.',
        ctaPrimario: 'Pedir projeto 3D',
        ctaSecundario: 'Ver ambientes prontos',
        stats: [
          { valor: '620', label: 'ambientes entregues' },
          { valor: '35 dias', label: 'prazo médio' },
          { valor: '10 anos', label: 'de garantia' },
        ],
      },

      produtos: [
        { nome: 'Cozinha Planejada', desc: 'Torre quente, gavetões com corrediça oculta e nicho pro micro-ondas. Projeto sob medida.', preco: 'R$ 18.900', meta: 'a partir de' },
        { nome: 'Closet Sob Medida', desc: 'Divisórias por tipo de peça, porta de correr em vidro e iluminação em LED na prateleira.', preco: 'R$ 14.600', meta: 'a partir de' },
        { nome: 'Home Office Compacto', desc: 'Bancada com passagem de cabo, gaveta com chave e prateleira até o teto em 1,20 m de parede.', preco: 'R$ 6.400', meta: 'a partir de' },
        { nome: 'Dormitório Infantil', desc: 'Cama com gaveta, escrivaninha acoplada e cantos arredondados. Cresce junto com a criança.', preco: 'R$ 9.200', meta: 'a partir de' },
        { nome: 'Área Gourmet', desc: 'Armário com churrasqueira embutida, tampo em quartzo e portas em MDF laqueado.', preco: 'R$ 16.800', meta: 'a partir de' },
        { nome: 'Projeto 3D + Medição', desc: 'Visita técnica, planta e render do ambiente com os móveis. Aprovou, entra na produção.', preco: 'Grátis', meta: 'sem compromisso' },
      ],

      orcamento: {
        etapas: [
          {
            titulo: 'Qual ambiente',
            ajuda: 'Escolha o ambiente principal do projeto. Se for mais de um, começamos pelo maior.',
            opcoes: [
              { label: 'Cozinha', desc: 'Armários, torre e tampo', fator: 1 },
              { label: 'Quarto ou closet', desc: 'Guarda-roupa e cabeceira', fator: 0.85 },
              { label: 'Sala e home theater', desc: 'Painel, rack e estante', fator: 0.75 },
              { label: 'Home office', desc: 'Bancada e armário alto', fator: 0.6 },
              { label: 'Área gourmet', desc: 'Armário e churrasqueira', fator: 1.1 },
            ],
          },
          {
            titulo: 'Metragem de parede',
            ajuda: 'Some a parede onde o móvel vai encostar. Medida aproximada já serve pra base.',
            opcoes: [
              { label: 'Até 3 m', desc: 'Ambiente compacto', fator: 0.8 },
              { label: '3 a 4,5 m', desc: 'O mais comum', fator: 1 },
              { label: '4,5 a 6 m', desc: 'Ambiente amplo', fator: 1.35 },
              { label: 'Acima de 6 m', desc: 'Projeto grande, com ilha', fator: 1.7 },
            ],
          },
          {
            titulo: 'Acabamento',
            ajuda: 'Isso muda o preço final e o prazo. Dá pra ver a amostra na medição.',
            opcoes: [
              { label: 'MDF branco estruturado', desc: 'Padrão, sem laqueado', fator: 1 },
              { label: 'MDF amadeirado + laqueado', desc: 'Portas com pintura lisa', fator: 1.2 },
              { label: 'Portas de vidro com perfil', desc: 'Perfil de alumínio embutido', fator: 1.35 },
              { label: 'Vidro + LED nas prateleiras', desc: 'Luz quente sob medida', fator: 1.45 },
            ],
          },
        ],
        base: 15000,
        faixas: [
          { qtd: 'até 3 m', preco: 12000, prazo: '28 dias' },
          { qtd: '3 a 4,5 m', preco: 15000, prazo: '32 dias' },
          { qtd: '4,5 a 6 m', preco: 20250, prazo: '38 dias' },
          { qtd: 'acima de 6 m', preco: 25500, prazo: '45 dias' },
        ],
        diferenciais: [
          'Projeto 3D com medida de cada parede antes de qualquer corte.',
          'Medição em casa feita por quem vai desenhar o móvel, não por vendedor.',
          'Montagem com equipe própria e descarte do móvel antigo incluso.',
          'Ferragem Blum ou Hafele com 10 anos de garantia na nota.',
        ],
        portifolio: [
          { titulo: 'Cozinha verde-oliva', desc: '4,2 m com torre quente e tampo em quartzo', imagem: 'custom-kitchen-olive-green-cabinets' },
          { titulo: 'Closet com vidro', desc: 'Portas de correr e LED em cada prateleira', imagem: 'walk-in-closet-glass-doors-led-lighting' },
          { titulo: 'Home office bege', desc: 'Bancada de 1,80 m em vão de 1,20 m', imagem: 'beige-home-office-custom-desk' },
          { titulo: 'Área gourmet', desc: 'Churrasqueira embutida e armário até o teto', imagem: 'gourmet-area-built-in-grill-cabinets' },
        ],
      },

      galeria: [
        { seed: 'custom-kitchen-olive-green-cabinets', alt: 'Cozinha planejada com armários verde-oliva e tampo claro' },
        { seed: 'walk-in-closet-glass-doors-led-lighting', alt: 'Closet sob medida com portas de vidro e LED aceso' },
        { seed: '3d-interior-design-render-client-meeting', alt: 'Projeto 3D do ambiente sendo apresentado ao cliente' },
        { seed: 'carpenter-assembling-mdf-cabinet-workshop', alt: 'Marceneiro montando armário de MDF na oficina' },
        { seed: 'beige-home-office-custom-desk', alt: 'Home office compacto com bancada sob medida em tons de bege' },
        { seed: 'gourmet-area-built-in-grill-cabinets', alt: 'Área gourmet com churrasqueira embutida e armários planejados' },
      ],

      depoimentos: [
        { nome: 'Fernanda Toledo', papel: 'apartamento de 74 m², São Bernardo', nota: 5, texto: 'Aproveitaram um vão de 38 cm que eu achava inútil. Virou despensa. A cozinha parece 20% maior e o prazo bateu certinho.' },
        { nome: 'Cláudio Nakamura', papel: 'sobrado no Jardim do Mar', nota: 5, texto: 'Já tinha sido mal atendido por duas lojas grandes. Aqui o projeto veio com medida de cada parede e o orçamento não mudou um centavo na entrega.' },
        { nome: 'Aline Prado', papel: 'primeiro apartamento', nota: 5, texto: 'Mostraram em 3D e eu pedi pra mudar a gaveta de lugar duas vezes. Mudaram sem cobrar. No dia da montagem, estava igual ao desenho.' },
      ],

      pacotes: [],

      faq: [
        { q: 'O projeto 3D é gratuito mesmo?', a: 'A medição e o projeto 3D são gratuitos pra quem está na região do ABC e Grande São Paulo. Você recebe a planta e o render e decide depois, sem compromisso de fechar.' },
        { q: 'Qual o prazo de entrega?', a: 'Em média 35 dias úteis depois da aprovação do projeto e da assinatura. Cozinhas e closets grandes podem chegar a 45. O prazo fica escrito no contrato, com multa se atrasar.' },
        { q: 'Que material vocês usam?', a: 'MDF de 18 mm com ferragem Blum ou Hafele e 10 anos de garantia nas dobradiças e corrediças. MDF de 25 mm nas bancadas e tampos que recebem peso.' },
        { q: 'Vocês desmontam o móvel antigo?', a: 'Desmontamos e retiramos o móvel antigo no dia da montagem, com descarte incluído no orçamento. É só deixar as gavetas vazias.' },
      ],

      contato: {
        whatsapp: '5511933640871',
        telefone: '(11) 4127-9035',
        endereco: 'Av. Kennedy, 780 — Jardim do Mar, São Bernardo do Campo/SP',
        horario: 'Seg a sex, 8h30 às 18h · Sáb, 9h às 13h',
        instagram: '@casaprumo.planejados',
        maps: 'https://maps.google.com/?q=Av+Kennedy+Jardim+do+Mar+Sao+Bernardo+do+Campo',
      },

      seo: {
        title: 'Casa Prumo — Móveis planejados sob medida em São Bernardo',
        description: 'Móveis planejados com projeto 3D gratuito, marcenaria própria no ABC e 10 anos de garantia. Cozinhas, closets e home offices sob medida em São Bernardo do Campo.',
      },

      tema: {
        accent: '#6E7A46', accentDark: '#4A5330',
        glow: 'rgba(110,122,70,.24)', glow2: 'rgba(214,201,168,.22)',
        grad: '#D9CFAE,#8C9A5E 60%,#4A5330',
        fonte: 'Bricolage Grotesque',
      },
    },
  ],
};
