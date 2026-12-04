/* Bom Lar Materiais — dados da demo. Preços de exemplo. */
export const DEPS = [
  { id: 'pintura', nome: 'Pintura', foto: 'img/baldes' },
  { id: 'ferramentas', nome: 'Ferramentas', foto: 'img/painel-ferr' },
  { id: 'eletrica', nome: 'Elétrica', foto: 'img/lampada' },
  { id: 'hidraulica', nome: 'Hidráulica', foto: 'img/torneira' },
  { id: 'jardim', nome: 'Jardim', foto: 'img/mangueira-2' },
  { id: 'escadas', nome: 'Escadas', foto: 'img/escada' },
];
export const PRODUTOS = [
  { id: 'acr18', nome: 'Tinta acrílica fosca 18 L branco neve', dep: 'pintura', preco: 289.9, de: 339.9, foto: 'img/latas-top', oferta: true },
  { id: 'massa', nome: 'Massa acrílica 25 kg', dep: 'pintura', preco: 119.9, de: 139.9, foto: 'img/espatula-balde', oferta: true },
  { id: 'pinceis', nome: 'Kit pincéis para acabamento (6 un.)', dep: 'pintura', preco: 29.9, foto: 'img/pinceis' },
  { id: 'rolo', nome: 'Rolo de lã 23 cm com bandeja', dep: 'pintura', preco: 44.9, de: 54.9, foto: 'img/rolo-parede', oferta: true },
  { id: 'fita', nome: 'Fita crepe 48 mm (pacote com 3)', dep: 'pintura', preco: 39.9, foto: 'img/fita' },
  { id: 'furadeira', nome: 'Furadeira e parafusadeira a bateria 12 V', dep: 'ferramentas', preco: 289.9, de: 349.9, foto: 'img/furadeira-2', oferta: true },
  { id: 'chaves', nome: 'Jogo de ferramentas 40 peças', dep: 'ferramentas', preco: 129.9, foto: 'img/ferramentas' },
  { id: 'carpintaria', nome: 'Kit carpintaria: serrote, formões e grosa', dep: 'ferramentas', preco: 189.9, foto: 'img/ferramentas-2' },
  { id: 'lampada', nome: 'Lâmpada LED 9 W bivolt (10 un.)', dep: 'eletrica', preco: 59.9, de: 79.9, foto: 'img/lampada', oferta: true },
  { id: 'torneira-g', nome: 'Torneira gourmet de mesa inox', dep: 'hidraulica', preco: 249.9, foto: 'img/torneira-2' },
  { id: 'misturador', nome: 'Misturador monocomando preto fosco', dep: 'hidraulica', preco: 319.9, foto: 'img/torneira' },
  { id: 'mangueira', nome: 'Mangueira 30 m com esguicho', dep: 'jardim', preco: 119.9, foto: 'img/mangueira' },
  { id: 'enrolador', nome: 'Mangueira 20 m trançada', dep: 'jardim', preco: 89.9, foto: 'img/mangueira-2' },
  { id: 'escada', nome: 'Escada de madeira 6 degraus', dep: 'escadas', preco: 189.9, foto: 'img/escada' },
];
export const BAIRROS = [
  ['Centro', 0, 'hoje'], ['Eldorado', 15, 'hoje'], ['Serraria', 15, 'hoje'], ['Taboão', 20, 'amanhã cedo'],
  ['Piraporinha', 20, 'hoje'], ['Campanário', 25, 'amanhã cedo'], ['Conceição', 15, 'hoje'], ['Outro bairro', null, 'a combinar'],
];
