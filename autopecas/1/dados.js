/* Rota Autopeças — dados da demo. Preços de exemplo. Depoimentos: TROCAR. */
export const VEICULOS = {
  Chevrolet: { Onix: { anos: [2013, 2024], motores: ['1.0', '1.0 Turbo', '1.4'], k: 'onix' }, Prisma: { anos: [2013, 2019], motores: ['1.0', '1.4'], k: 'onix' }, Tracker: { anos: [2020, 2024], motores: ['1.0 Turbo', '1.2 Turbo'], k: 'tracker' } },
  Volkswagen: { Gol: { anos: [2008, 2023], motores: ['1.0', '1.6'], k: 'gol' }, Polo: { anos: [2018, 2024], motores: ['1.0', '1.0 TSI'], k: 'polo' }, Saveiro: { anos: [2010, 2023], motores: ['1.6'], k: 'gol' } },
  Fiat: { Argo: { anos: [2018, 2024], motores: ['1.0', '1.3'], k: 'argo' }, Strada: { anos: [2014, 2024], motores: ['1.3', '1.4'], k: 'strada' }, Uno: { anos: [2011, 2021], motores: ['1.0'], k: 'uno' } },
  Hyundai: { HB20: { anos: [2013, 2024], motores: ['1.0', '1.0 Turbo', '1.6'], k: 'hb20' }, Creta: { anos: [2017, 2024], motores: ['1.6', '2.0'], k: 'creta' } },
  Renault: { Kwid: { anos: [2018, 2024], motores: ['1.0'], k: 'kwid' }, Sandero: { anos: [2012, 2022], motores: ['1.0', '1.6'], k: 'sandero' } },
  Toyota: { Corolla: { anos: [2010, 2024], motores: ['1.8', '2.0'], k: 'corolla' }, Etios: { anos: [2013, 2021], motores: ['1.3', '1.5'], k: 'etios' } },
  Honda: { Civic: { anos: [2012, 2021], motores: ['1.8', '2.0'], k: 'civic' }, Fit: { anos: [2009, 2021], motores: ['1.4', '1.5'], k: 'fit' } },
};

export const CATS = [
  { id: 'freios', nome: 'Freios', foto: 'img/pinca' },
  { id: 'suspensao', nome: 'Suspensão', foto: 'img/amortecedor' },
  { id: 'oleo', nome: 'Óleo e filtros', foto: 'img/oleo-despeja' },
  { id: 'motor', nome: 'Motor e ignição', foto: 'img/correia' },
  { id: 'eletrica', nome: 'Bateria e elétrica', foto: 'img/bateria' },
  { id: 'iluminacao', nome: 'Iluminação', foto: 'img/farol' },
  { id: 'acessorios', nome: 'Palhetas e acessórios', foto: 'img/palheta' },
  { id: 'pneus', nome: 'Pneus', foto: 'img/pneu' },
];

/* aplic: chaves de modelo; '*' = universal */
export const PRODUTOS = [
  { id: 'pastilha-dianteira', nome: 'Pastilha de freio dianteira cerâmica', cat: 'freios', preco: 129.9, de: 159.9, ref: 'PD-1187', foto: 'img/pinca', aplic: ['onix', 'hb20', 'argo', 'gol', 'polo', 'kwid', 'sandero', 'uno'], aplicTxt: 'Onix, HB20, Argo, Gol, Polo, Kwid, Sandero e Uno', garantia: '6 meses', oferta: true, desc: 'Jogo com 4 pastilhas para o eixo dianteiro. Composto cerâmico: menos pó na roda e menos chiado. Acompanha sensor onde o carro usa.' },
  { id: 'disco-ventilado', nome: 'Disco de freio ventilado (par)', cat: 'freios', preco: 289.9, ref: 'DF-2240', foto: 'img/disco', aplic: ['onix', 'hb20', 'argo', 'polo', 'tracker', 'creta'], aplicTxt: 'Onix, HB20, Argo, Polo, Tracker e Creta', garantia: '1 ano', oferta: false, desc: 'Par de discos dianteiros ventilados, já balanceados. Troque junto com as pastilhas para o freio assentar por igual.' },
  { id: 'amortecedor-dianteiro', nome: 'Amortecedor dianteiro (par)', cat: 'suspensao', preco: 489.9, de: 559.9, ref: 'AM-0931', foto: 'img/amortecedor', aplic: ['onix', 'hb20', 'gol', 'argo', 'kwid', 'sandero'], aplicTxt: 'Onix, HB20, Gol, Argo, Kwid e Sandero', garantia: '2 anos', oferta: true, desc: 'Par de amortecedores a gás para o eixo dianteiro. Devolve a estabilidade em curva e freada. Recomendamos trocar o kit batente e coxim junto.' },
  { id: 'kit-rosca', nome: 'Kit suspensão rosca regulável', cat: 'suspensao', preco: 1890, ref: 'KR-4410', foto: 'img/coilover', aplic: ['onix', 'hb20', 'gol', 'polo', 'civic'], aplicTxt: 'Onix, HB20, Gol, Polo e Civic', garantia: '1 ano', oferta: false, desc: 'Kit com 4 amortecedores de corpo roscado para regular a altura. Instalação com alinhamento obrigatório depois.' },
  { id: 'oleo-5w30', nome: 'Óleo de motor 5W30 sintético 1 L', cat: 'oleo', preco: 42.9, ref: 'OL-5W30', foto: 'img/oleo-2', aplic: ['*'], aplicTxt: 'Motores flex que pedem 5W30 (confira no manual)', garantia: 'lacrado', oferta: true, un: 'litro', desc: 'Óleo sintético API SP. A maioria dos carros 1.0 e 1.0 turbo leva de 3,5 a 4 litros. A gente confere a quantidade do seu motor no WhatsApp.' },
  { id: 'oleo-15w40', nome: 'Óleo de motor 15W40 semissintético 4 L', cat: 'oleo', preco: 109.9, ref: 'OL-15W40', foto: 'img/oleo', aplic: ['gol', 'uno', 'strada', 'sandero', 'fit', 'etios'], aplicTxt: 'Motores aspirados mais antigos: Gol, Uno, Strada, Sandero, Fit e Etios', garantia: 'lacrado', oferta: false, desc: 'Galão de 4 litros, semissintético. Indicado para motores com mais quilometragem que pedem 15W40.' },
  { id: 'filtro-ar', nome: 'Filtro de ar do motor', cat: 'oleo', preco: 39.9, ref: 'FA-0712', foto: 'img/filtro-ar', aplic: ['onix', 'hb20', 'argo', 'gol', 'polo', 'kwid', 'tracker'], aplicTxt: 'Onix, HB20, Argo, Gol, Polo, Kwid e Tracker', garantia: '3 meses', oferta: false, desc: 'Troque a cada 10 mil km ou na troca de óleo. Filtro sujo aumenta o consumo.' },
  { id: 'velas', nome: 'Jogo de velas de ignição (4 un.)', cat: 'motor', preco: 119.9, de: 139.9, ref: 'VI-3305', foto: 'img/vela', aplic: ['onix', 'hb20', 'argo', 'gol', 'uno', 'strada', 'sandero', 'kwid', 'etios'], aplicTxt: 'Onix, HB20, Argo, Gol, Uno, Strada, Sandero, Kwid e Etios', garantia: '6 meses', oferta: true, desc: 'Jogo com 4 velas de níquel com folga calibrada de fábrica. Kwid leva 3 — a gente ajusta no pedido.' },
  { id: 'kit-correia', nome: 'Kit correia dentada com tensor', cat: 'motor', preco: 219.9, ref: 'KC-1650', foto: 'img/correia', aplic: ['gol', 'uno', 'sandero', 'strada', 'argo', 'hb20'], aplicTxt: 'Gol, Uno, Sandero, Strada, Argo e HB20', garantia: '1 ano', oferta: false, desc: 'Correia dentada + tensor. Correia que arrebenta empena válvula: troque no prazo do manual (normalmente 50 a 60 mil km).' },
  { id: 'bateria-60', nome: 'Bateria 60Ah selada', cat: 'eletrica', preco: 449.9, de: 499.9, ref: 'BT-60D', foto: 'img/bateria', aplic: ['*'], aplicTxt: 'Maioria dos carros 1.0 a 1.6 (polo positivo à direita)', garantia: '18 meses', oferta: true, desc: 'Preço na troca da sua bateria usada. Instalação grátis na loja em 10 minutos, com teste do alternador.' },
  { id: 'led-h4', nome: 'Lâmpada LED para farol H4 (par)', cat: 'iluminacao', preco: 129.9, ref: 'LD-H4', foto: 'img/farol', aplic: ['*'], aplicTxt: 'Faróis com encaixe H4 (a maioria dos populares)', garantia: '1 ano', oferta: false, desc: 'Luz branca 6000K, com dissipador. Plug and play: não precisa mexer na fiação.' },
  { id: 'palheta', nome: 'Palheta do limpador (par)', cat: 'acessorios', preco: 59.9, ref: 'PL-2618', foto: 'img/palheta', aplic: ['*'], aplicTxt: 'Engate universal, medidas de 14” a 26”', garantia: '6 meses', oferta: false, desc: 'Palheta de silicone que não trepida no vidro. Diga o modelo e a gente separa a medida certa.' },
  { id: 'pneu-175', nome: 'Pneu 175/70 R14', cat: 'pneus', preco: 329.9, ref: 'PN-17570', foto: 'img/pneu', aplic: ['onix', 'gol', 'uno', 'hb20', 'sandero', 'etios', 'fit'], aplicTxt: 'Medida original de Onix, Gol, Uno, HB20, Sandero, Etios e Fit (versões aro 14)', garantia: '5 anos', oferta: false, desc: 'Pneu novo com selo do Inmetro. Montagem e balanceamento com parceiro ao lado da loja.' },
];

export const KIT_REVISAO = { itens: [['oleo-5w30', 4], ['filtro-ar', 1], ['velas', 1]], desconto: 0.1 };
