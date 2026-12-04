/* Garagem 47 — dados da demo. Preços de exemplo. Galeria e depoimentos: TROCAR. */
export const DESEJOS = [
  { id: 'tela', nome: 'Tela no painel', sub: 'Multimídia, CarPlay, câmera de ré', foto: 'img/multimidia' },
  { id: 'som', nome: 'Som que bate', sub: 'Alto-falantes, sub e módulo', foto: 'img/falantes-verm' },
  { id: 'luz', nome: 'Luz de verdade', sub: 'LED, DRL e luz ambiente', foto: 'img/led-angel' },
  { id: 'interior', nome: 'Interior novo', sub: 'Capa de banco e tapete', foto: 'img/banco' },
  { id: 'seguranca', nome: 'Mais segurança', sub: 'Câmera veicular e suporte', foto: 'img/dashcam' },
  { id: 'estetica', nome: 'Brilho de novo', sub: 'Polimento e vitrificação', foto: 'img/polimento' },
];
export const PRODUTOS = [
  { id: 'mm-9', nome: 'Central multimídia 9” com CarPlay e Android Auto', d: 'tela', preco: 1290, de: 1490, inst: 150, foto: 'img/multimidia', tempo: '2h', destaque: 'Mais pedido' },
  { id: 'mm-7', nome: 'Multimídia 7” com câmera de ré', d: 'tela', preco: 890, inst: 120, foto: 'img/multimidia-2', tempo: '1h30' },
  { id: 'dashcam', nome: 'Câmera veicular Full HD com Wi-Fi', d: 'seguranca', preco: 349, inst: 60, foto: 'img/dashcam', tempo: '40 min', destaque: 'App' },
  { id: 'suporte', nome: 'Suporte magnético de celular', d: 'seguranca', preco: 69.9, inst: 0, foto: 'img/suporte', tempo: 'na hora' },
  { id: 'led-h7', nome: 'Kit lâmpada LED 6000K (par)', d: 'luz', preco: 189, inst: 40, foto: 'img/led', tempo: '30 min' },
  { id: 'drl', nome: 'DRL de LED no farol (par)', d: 'luz', preco: 459, inst: 180, foto: 'img/led-angel', tempo: '3h', destaque: 'Novo' },
  { id: 'ambiente', nome: 'Luz ambiente RGB 64 cores', d: 'luz', preco: 389, inst: 180, foto: 'img/ambiente', tempo: '3h' },
  { id: 'falantes', nome: 'Alto-falantes 6” coaxiais (par)', d: 'som', preco: 289, inst: 80, foto: 'img/falantes', tempo: '1h' },
  { id: 'sub', nome: 'Caixa com subwoofer 12” e módulo', d: 'som', preco: 1190, de: 1350, inst: 150, foto: 'img/sub', tempo: '2h', destaque: 'Grave' },
  { id: 'capa-banco', nome: 'Capa de banco em couro sintético (jogo)', d: 'interior', preco: 690, inst: 100, foto: 'img/banco', tempo: '2h' },
  { id: 'tapete', nome: 'Tapete sob medida em carpete', d: 'interior', preco: 189, inst: 0, foto: 'img/tapete', tempo: 'na hora' },
  { id: 'polimento', nome: 'Polimento técnico + vitrificação', d: 'estetica', preco: 590, inst: 0, foto: 'img/polimento', tempo: '1 dia', servico: true },
];
export const PACOTES = [
  { id: 'app', nome: 'Kit Motorista de App', foto: 'img/multimidia-2', itens: ['mm-7', 'dashcam', 'suporte', 'tapete'], desc: 'Tela com câmera de ré, câmera gravando a corrida e celular sempre à vista.', desconto: 0.12 },
  { id: 'noite', nome: 'Kit Noite', foto: 'img/ambiente-porta', itens: ['led-h7', 'drl', 'ambiente'], desc: 'Farol que enxerga, DRL de assinatura e o interior com a cor que você escolher.', desconto: 0.1 },
  { id: 'grave', nome: 'Kit Grave', foto: 'img/falantes-verm', itens: ['falantes', 'sub'], desc: 'Par de 6” nas portas e caixa de 12” no porta-malas, regulados no seu carro.', desconto: 0.1 },
];
