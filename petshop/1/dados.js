/* Pet Shop Copacabana — dados da loja (demonstração).
   Nome vem do Instagram @pet_shop_copacabana. Endereço, telefone e horário: A CONFIRMAR com o dono (não inventar).
   Avaliações: PLACEHOLDERS — TROCAR pelas reais do Google. Preços: exemplo. */
export const LOJA = {
  nome: 'Pet Shop Copacabana',
  nomeCurto: 'Copacabana',
  atendente: 'Pet Shop Copacabana',
  bairro: 'Copacabana, Rio de Janeiro',
  endereco: '', // A CONFIRMAR
  horario: '', // A CONFIRMAR
  instagram: '@pet_shop_copacabana',
  instagramUrl: 'https://www.instagram.com/pet_shop_copacabana/',
  pix: 0.05,
  parcelas: 3,
  programada: 0.10,
  freteGratisAcima: 199,
  cupom: 'PRIMEIRA10',
};

export const PETS = [
  { id: 'cao', nome: 'Cachorro', foto: 'img/pet-cao' },
  { id: 'gato', nome: 'Gato', foto: 'img/pet-gato' },
  { id: 'passaro', nome: 'Pássaros', foto: 'img/pet-passaro' },
  { id: 'peixe', nome: 'Peixes', foto: 'img/pet-peixe' },
  { id: 'roedor', nome: 'Roedores', foto: 'img/pet-roedor' },
];

export const CATS = [
  { id: 'racoes', nome: 'Rações', curto: 'Rações', foto: 'img/p/golden-adulto-frango-1' },
  { id: 'petiscos', nome: 'Petiscos', curto: 'Petiscos', foto: 'img/p/dreamies-carne-1' },
  { id: 'higiene', nome: 'Areia e higiene', curto: 'Higiene', foto: 'img/p/pipicat-classic-1' },
  { id: 'farmacia', nome: 'Farmácia e antipulgas', curto: 'Farmácia', foto: 'img/p/simparic-1' },
  { id: 'brinquedos', nome: 'Brinquedos', curto: 'Brinquedos', foto: 'img/p/kong-classic-1' },
  { id: 'camas', nome: 'Camas e acessórios', curto: 'Camas', foto: 'img/p/cama-fabrica-pet-1' },
  { id: 'passeio', nome: 'Coleiras e passeio', curto: 'Passeio', foto: 'img/p/peitoral-doco-1' },
];

export const FASES = { filhote: 'Filhote', adulto: 'Adulto', senior: 'Sênior' };
export const PORTES = { pequeno: 'Porte pequeno', medio: 'Porte médio', grande: 'Porte grande' };

/* Avaliações de exemplo — TROCAR pelas reais */
export const AVALIACOES = [
  { nome: 'Cliente 1', pet: 'tutora do Thor', txt: 'Pedi a ração pelo WhatsApp de manhã e chegou no mesmo dia. Atendimento muito atencioso.' },
  { nome: 'Cliente 2', pet: 'tutor da Mel', txt: 'O banho e tosa é caprichado e a Mel volta cheirosa e calma. Já deixo agendado todo mês.' },
  { nome: 'Cliente 3', pet: 'tutora do Simba', txt: 'Levei o Simba para vacinar e ainda saí com a areia e o sachê que ele gosta. Tudo num lugar só.' },
];
