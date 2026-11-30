/* =====================================================================
   TROCAR: avaliações PROVISÓRIAS (plausíveis, inventadas) da demo de
   Assistência técnica. Troque pelas avaliações reais do Google do cliente.
   Campos: nome, quando, aparelho, texto, nota (1-5)
   ===================================================================== */
export const RESUMO = { nota: 4.9, total: 1286, barras: [93, 5, 1, 0, 1] }; // TROCAR: nota e total reais do Google

export const DEPOIMENTOS = {
  nucleo: [
    { nome: 'Camila R.', quando: 'há 1 semana', aparelho: 'iPhone 13 · tela', texto: 'Mandei a foto da tela pelo WhatsApp às 10h, já veio o valor certinho. Deixei na hora do almoço e às 14h estava pronto. Face ID e True Tone funcionando como antes.', nota: 5 },
    { nome: 'Rodrigo M.', quando: 'há 2 semanas', aparelho: 'Galaxy S23 · não ligava', texto: 'Duas assistências disseram que era placa perdida. Aqui acharam o curto no microscópio, me mandaram foto e vídeo do reparo. Recuperei o celular e todas as fotos dos meus filhos.', nota: 5 },
    { nome: 'Patrícia L.', quando: 'há 3 semanas', aparelho: 'iPhone 11 · bateria', texto: 'Atendimento transparente: mostraram a saúde da bateria antes e depois. Troca em 40 minutos, tomei um café ali do lado e voltei.', nota: 5 },
    { nome: 'Diego A.', quando: 'há 1 mês', aparelho: 'Moto Edge 40 · caiu na água', texto: 'Caiu na piscina no sábado. Segui a orientação deles de não carregar, levei na segunda cedo e salvaram. Me explicaram tudo sem empurrar nada.', nota: 5 },
    { nome: 'Fernanda S.', quando: 'há 1 mês', aparelho: 'Seminovo iPhone 14 Pro', texto: 'Comprei um seminovo com laudo e garantia. Veio com bateria em 95% e nota fiscal. Melhor do que arriscar em marketplace.', nota: 5 },
    { nome: 'Lucas T.', quando: 'há 2 meses', aparelho: 'Redmi Note 13 · conector', texto: 'Não carregava mais. Resolveram no mesmo dia e me mandaram foto de cada etapa pelo WhatsApp. Preço justo.', nota: 4 },
  ],
  // TROCAR: depoimentos reais do Google da loja (Ligado Store, assistencia/2)
  ligado: [
    { nome: 'Juliana P.', quando: 'há 4 dias', aparelho: 'Capa + película', texto: 'Pedi pelo WhatsApp de manhã e o motoboy entregou à tarde. Película aplicada certinha, sem bolha.', nota: 5 },
    { nome: 'Marcos V.', quando: 'há 2 semanas', aparelho: 'Fone TWS', texto: 'Preço melhor que no marketplace e com nota fiscal. Troquei a cor sem burocracia.', nota: 5 },
    { nome: 'Bianca F.', quando: 'há 1 mês', aparelho: 'Seminovo iPhone 13', texto: 'Seminovo impecável, bateria em 90% e garantia por escrito. Atendimento muito rápido.', nota: 5 },
  ],
};

// TROCAR: nota e total reais do Google da Ligado Store
export const RESUMO_LIGADO = { nota: 4.9, total: 1024 };

