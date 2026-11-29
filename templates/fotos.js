/* ============================================================
   fotos.js — catálogo de fotos temáticas por nicho/variant.

   Por que existe: banco de imagem aleatório (picsum) entrega
   foto de pôr do sol num pet shop. Aqui cada variant aponta
   para fotos que realmente mostram o negócio.

   Chave: `${slug}/${variantSlug}` com fallback para o nicho.
   ============================================================ */

const P = {
  /* ---------------- PET SHOP ---------------- */
  'petshop/1': [
    ['1516734212186-a967f81ad0d7', 'Cão de pelo longo recebendo escovação na mesa de tosa'],
    ['1552053831-71594a27632d', 'Filhote golden com o graveto favorito no jardim'],
    ['1576201836106-db1758fd1c97', 'Filhote correndo solto na área externa do hotel'],
    ['1450778869180-41d0601e046e', 'Hóspede descansando na grama depois do banho'],
    ['1548199973-03cce0bbc87b', 'Dois cães pequenos brincando no quintal'],
    ['1583337130417-3346a1be7dee', 'Bulldog francês esperando a vez no spa'],
  ],
  'petshop/2': [
    ['1583337130417-3346a1be7dee', 'Bulldog francês com bandana limpa depois do banho'],
    ['1548199973-03cce0bbc87b', 'Dois cães de porte pequeno na fila do banho e tosa'],
    ['1514888286974-6c03e2ca1dba', 'Gato esperando o banho no balcão da loja'],
    ['1516734212186-a967f81ad0d7', 'Tosa na tesoura feita com calma, sem sedativo'],
    ['1560807707-8cc77767d783', 'Filhote de cavalier com o brinquedo novo'],
    ['1576201836106-db1758fd1c97', 'Cachorro correndo no quintal depois do atendimento'],
  ],
  'petshop/3': [
    ['1450778869180-41d0601e046e', 'Cão descansando na grama depois da turma da creche'],
    ['1576201836106-db1758fd1c97', 'Filhote solto na área de socialização'],
    ['1552053831-71594a27632d', 'Filhote em treino de obediência com graveto'],
    ['1548199973-03cce0bbc87b', 'Dois cães aprendendo a dividir o espaço na creche'],
    ['1516734212186-a967f81ad0d7', 'Cão sendo manuseado com calma durante o treino'],
    ['1560807707-8cc77767d783', 'Filhote em sessão de reforço positivo'],
  ],

  /* ---------------- ÓTICA ---------------- */
  'otica/1': [
    ['1574258495973-f010dfbb5371', 'Armação de grau em acetato sobre fundo claro'],
    ['1511499767150-a48a237f0083', 'Óculos redondos de metal com lente cristal'],
    ['1572635196237-14b3f281503f', 'Óculos de sol preto modelo wayfarer'],
    ['1508296695146-257a814070b4', 'Óculos de sol com lente degradê na vitrine'],
    ['1591076482161-42ce6da69f67', 'Óculos apoiados na mesa de atendimento da loja'],
    ['1517841905240-472988babdf9', 'Cliente sorrindo com a armação nova no rosto'],
  ],
  'otica/2': [
    ['1574258495973-f010dfbb5371', 'Armação de grau a partir de R$ 129 na vitrine'],
    ['1511499767150-a48a237f0083', 'Óculos redondos de metal do kit econômico'],
    ['1591076482161-42ce6da69f67', 'Óculos prontos para retirada na mesa da loja'],
    ['1517841905240-472988babdf9', 'Cliente depois do exame de vista gratuito'],
    ['1508296695146-257a814070b4', 'Óculos de sol com desconto para quem faz o grau'],
  ],
  'otica/3': [
    ['1473496169904-658ba7c44d8a', 'Óculos de sol polarizado na areia da praia'],
    ['1508296695146-257a814070b4', 'Lente polarizada testada contra o reflexo da água'],
    ['1572635196237-14b3f281503f', 'Armação esportiva leve para corrida'],
    ['1517841905240-472988babdf9', 'Cliente infantil aprovando a armação flexível'],
    ['1511499767150-a48a237f0083', 'Armação infantil com haste flexível'],
  ],

  /* ---------------- GRÁFICA ---------------- */
  'grafica/1': [
    ['1611532736597-de2d4265fba3', 'Caderno de rascunho com o esboço da papelaria corporativa'],
    ['1586075010923-2dd4570fb338', 'Papel texturizado aprovado antes da tiragem'],
    ['1544716278-ca5e3f4abd8c', 'Prova de cor aberta sobre a mesa de criação'],
    ['1561070791-2526d30994b5', 'Leque Pantone usado na conferência de cor'],
    ['1517842645767-c639042777db', 'Bloco de notas e caneta na mesa do orçamento'],
    ['1616628188859-7a11abb6fcc9', 'Layout aprovado a lápis antes de ir para a máquina'],
  ],
  'grafica/2': [
    ['1611532736597-de2d4265fba3', 'Arquivo conferido antes de entrar na fila do mesmo dia'],
    ['1517842645767-c639042777db', 'Pedido anotado no balcão da expressa'],
    ['1586075010923-2dd4570fb338', 'Papel cortado na hora para a tiragem pequena'],
    ['1616628188859-7a11abb6fcc9', 'Arte revisada em minutos para liberar a impressão'],
    ['1544716278-ca5e3f4abd8c', 'Prova assinada antes de rodar'],
  ],
  'grafica/3': [
    ['1561070791-2526d30994b5', 'Cores do brinde aprovadas no leque Pantone'],
    ['1616628188859-7a11abb6fcc9', 'Arte do brinde desenhada à mão antes do vetor'],
    ['1611532736597-de2d4265fba3', 'Rascunho do kit de onboarding'],
    ['1586075010923-2dd4570fb338', 'Papel do adesivo antes do recorte'],
    ['1517842645767-c639042777db', 'Briefing do brinde de campanha na mesa'],
  ],

  /* ---------------- MÓVEIS ---------------- */
  'moveis/1': [
    ['1493663284031-b7e3aefcae8e', 'Sala montada com sofá de linho e almofadas'],
    ['1555041469-a586c61ea9bc', 'Sofá de três lugares no showroom'],
    ['1567538096630-e0c55bd6374c', 'Cadeira estofada em ambiente de luz natural'],
    ['1586023492125-27b2c045efd7', 'Poltrona amarela em sala com pé-direito alto'],
    ['1616486338812-3dadae4b4ace', 'Composição de sala com peças de madeira maciça'],
  ],
  'moveis/2': [
    ['1505693416388-ac5ce068fe85', 'Quarto montado com cama queen e criado-mudo'],
    ['1522771739844-6a9f6d5f14af', 'Quarto com iluminação indireta e cama box'],
    ['1616486338812-3dadae4b4ace', 'Sala de descanso com poltrona reclinável'],
    ['1567538096630-e0c55bd6374c', 'Cadeira de leitura ao lado da janela'],
    ['1493663284031-b7e3aefcae8e', 'Sofá-cama aberto para visita'],
  ],
  'moveis/3': [
    ['1616486338812-3dadae4b4ace', 'Sala planejada entregue e montada'],
    ['1586023492125-27b2c045efd7', 'Ambiente integrado com marcenaria sob medida'],
    ['1555041469-a586c61ea9bc', 'Sofá sob medida no vão exato da sala'],
    ['1522771739844-6a9f6d5f14af', 'Quarto com guarda-roupa planejado até o teto'],
    ['1567538096630-e0c55bd6374c', 'Cadeira do projeto entregue no prazo'],
  ],

  /* ---------------- UNIFORMES ---------------- */
  'uniformes/1': [
    ['1598033129183-c4f50c736f10', 'Camisa social do fardamento corporativo'],
    ['1521572163474-6864f9cf17ab', 'Camiseta branca básica em modelagem unissex'],
    ['1581655353564-df123a1eb820', 'Peça no cabide pronta para entrega'],
    ['1556821840-3a63f95609a7', 'Moletom com capuz para equipe de campo'],
    ['1622445275576-721325763afe', 'Boné com bordado do logo da empresa'],
  ],
  'uniformes/2': [
    ['1521572163474-6864f9cf17ab', 'Camiseta do kit escolar em malha reforçada'],
    ['1581655353564-df123a1eb820', 'Uniforme separado por série antes da entrega'],
    ['1576566588028-4147f3842f27', 'Camiseta com arte aprovada pela escola'],
    ['1556821840-3a63f95609a7', 'Agasalho do kit de inverno'],
    ['1503341504253-dff4815485f1', 'Camiseta escura do uniforme de educação física'],
  ],
  'uniformes/3': [
    ['1503341504253-dff4815485f1', 'Camisa de time com número nas costas'],
    ['1576566588028-4147f3842f27', 'Peça sublimada com arte do time'],
    ['1622445275576-721325763afe', 'Boné do time com escudo bordado'],
    ['1556821840-3a63f95609a7', 'Agasalho de aquecimento da equipe'],
    ['1521572163474-6864f9cf17ab', 'Camiseta de treino em tecido leve'],
  ],

  /* ---------------- BELEZA ---------------- */
  'beleza/1': [
    ['1560066984-138dadb4c035', 'Salão com cadeiras e espelhos na luz da manhã'],
    ['1521590832167-7bcbfaa6381f', 'Estação de coloração no fundo do salão'],
    ['1522337360788-8b13dee7a37e', 'Cabelo com movimento depois da escova'],
    ['1516975080664-ed2fc6a32937', 'Bancada de maquiagem com pincéis'],
    ['1487412947147-5cebf100ffc2', 'Detalhe do olho maquiado para a festa'],
  ],
  'beleza/2': [
    ['1570172619644-dfd03ed5d881', 'Atendimento facial na maca da clínica'],
    ['1544161515-4ab6ce6db874', 'Massagem corporal em ambiente de estética'],
    ['1616394584738-fc6e612e71b9', 'Bancada de cuidados com a pele'],
    ['1519415387722-a1c3bbef716c', 'Rotina de pele antes do protocolo'],
  ],
  'beleza/3': [
    ['1487412947147-5cebf100ffc2', 'Detalhe do olho com cílios aplicados'],
    ['1522337360788-8b13dee7a37e', 'Cabelo finalizado depois do design de sobrancelha'],
    ['1516975080664-ed2fc6a32937', 'Bancada do studio com pincéis e pinças'],
    ['1560066984-138dadb4c035', 'Maca de atendimento no studio'],
    ['1521590832167-7bcbfaa6381f', 'Espelho da estação de lash design'],
  ],
};

/* fallback: junta todas as fotos do nicho */
const porNicho = {};
for (const [key, list] of Object.entries(P)) {
  const slug = key.split('/')[0];
  (porNicho[slug] ||= []).push(...list);
}

export function fotosDe(slug, variantSlug) {
  return P[`${slug}/${variantSlug}`] || porNicho[slug] || [];
}

export function fotoUrl(id, w = 900, h = 700) {
  return `https://images.unsplash.com/photo-${id}?w=${w}&h=${h}&fit=crop&q=72&auto=format`;
}

export default P;
