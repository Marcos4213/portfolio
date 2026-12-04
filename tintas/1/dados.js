/* Cor & Casa Tintas — dados da demo. Preços de exemplo; nomes de cor próprios da loja. */
export const CORES = [
  { n: 'Verde Sálvia', h: '#9CAF88' }, { n: 'Terracota', h: '#C46A4A' }, { n: 'Azul Petróleo', h: '#2F5D6B' },
  { n: 'Rosa Antigo', h: '#D7A9A3' }, { n: 'Areia', h: '#DCCBAA' }, { n: 'Cinza Concreto', h: '#A9A7A1' },
  { n: 'Mostarda', h: '#D9A93B' }, { n: 'Verde Floresta', h: '#3F5B45' }, { n: 'Azul Sereno', h: '#9DB7CC' },
  { n: 'Linho', h: '#EEE6D6' }, { n: 'Grafite', h: '#4A4C50' }, { n: 'Lavanda', h: '#B9AACB' },
];
export const AMBIENTES = [
  { id: 'sala', nome: 'Sala', foto: 'img/sala-salvia', dica: 'Acrílica fosca lavável', cor: 'Verde Sálvia' },
  { id: 'quarto', nome: 'Quarto', foto: 'img/quarto-janela', dica: 'Acrílica fosca, sem cheiro', cor: 'Azul Sereno' },
  { id: 'destaque', nome: 'Parede de destaque', foto: 'img/arco-verde', dica: 'Cor forte em uma parede só', cor: 'Verde Floresta' },
  { id: 'infantil', nome: 'Quarto infantil', foto: 'img/parede-rosa', dica: 'Lavável e antimofo', cor: 'Rosa Antigo' },
  { id: 'fachada', nome: 'Fachada e muro', foto: 'img/fachada', dica: 'Acrílica emborrachada', cor: 'Linho' },
  { id: 'madeira', nome: 'Portas e madeira', foto: 'img/casa-verde', dica: 'Esmalte à base d’água', cor: 'Terracota' },
];
export const PRODUTOS = [
  { id: 'acr-18', nome: 'Tinta acrílica premium fosca 18 L', cat: 'tintas', preco: 389.9, de: 449.9, foto: 'img/baldes', rend: 'até 380 m² por demão', cor: true },
  { id: 'acr-36', nome: 'Tinta acrílica premium fosca 3,6 L', cat: 'tintas', preco: 109.9, foto: 'img/lata-rolo', rend: 'até 76 m² por demão', cor: true },
  { id: 'esmalte', nome: 'Esmalte à base d’água acetinado 3,6 L', cat: 'tintas', preco: 139.9, foto: 'img/latinhas', rend: 'portas, janelas e móveis', cor: true },
  { id: 'emborrachada', nome: 'Acrílica emborrachada para fachada 18 L', cat: 'tintas', preco: 459.9, foto: 'img/latas-top', rend: 'cobre microfissuras', cor: true },
  { id: 'rolo-la', nome: 'Rolo de lã 23 cm com cabo', cat: 'ferramentas', preco: 34.9, foto: 'img/rolo-parede', rend: 'para parede lisa' },
  { id: 'bandeja', nome: 'Bandeja de pintura reforçada', cat: 'ferramentas', preco: 14.9, foto: 'img/bandeja', rend: 'cabe rolo de 23 cm' },
  { id: 'pinceis', nome: 'Jogo de pincéis (5 un.)', cat: 'ferramentas', preco: 39.9, de: 49.9, foto: 'img/pincel-pote', rend: 'cerdas macias' },
  { id: 'fita', nome: 'Fita crepe 48 mm × 50 m', cat: 'ferramentas', preco: 16.9, foto: 'img/fita', rend: 'não descola a tinta' },
  { id: 'massa', nome: 'Massa corrida PVA 25 kg', cat: 'preparo', preco: 79.9, foto: 'img/massa', rend: 'parede interna' },
  { id: 'selador', nome: 'Selador acrílico 18 L', cat: 'preparo', preco: 149.9, foto: 'img/espatula-balde', rend: 'para reboco novo' },
  { id: 'espatula', nome: 'Espátula de aço 10 cm', cat: 'preparo', preco: 18.9, foto: 'img/espatula', rend: 'cabo emborrachado' },
  { id: 'lona', nome: 'Lona plástica 4 × 5 m', cat: 'preparo', preco: 22.9, foto: 'img/bandeja-2', rend: 'protege piso e móveis' },
];
export const KIT = { itens: ['rolo-la', 'bandeja', 'pinceis', 'fita', 'lona'], desconto: 0.15 };
