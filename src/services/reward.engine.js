/*
|--------------------------------------------------------------------------
| RECOMPENSAS POR RANK
|--------------------------------------------------------------------------
*/

export const REWARDS = {
  BRONZE_1: {
    customer: ["frete_gratis_300"],
    vendor: ["taxa_5", "1_flash_sale"]
  },

  BRONZE_2: {
    customer: ["frete_gratis_280"],
    vendor: ["taxa_0_proxima_venda"]
  },

  PRATA_1: {
    customer: ["frete_gratis_250", "cupom_4"],
    vendor: ["taxa_4_6", "2_flash_sale"]
  },

  PRATA_3: {
    customer: ["frete_gratis_2x_250"],
    vendor: ["taxa_4_5"]
  },

  OURO_1: {
    customer: ["cupom_5_semanal"],
    vendor: ["taxa_0_proxima_venda"]
  },

  OURO_3: {
    customer: ["frete_gratis_2x_200"],
    vendor: []
  },

  PLATINA_1: {
    customer: ["cupom_5_frete"],
    vendor: ["taxa_4_2"]
  },

  PLATINA_2: {
    customer: [],
    vendor: ["1_flash_sale_extra_4d"]
  },

  DIAMANTE_1: {
    customer: ["cupom_10", "frete_gratis", "boost_3"],
    vendor: ["taxa_0_proxima_venda", "3_flash_sale"]
  },

  DIAMANTE_3: {
    customer: ["cupom_25_150_200"],
    vendor: ["taxa_4"]
  },

  MESTRE_1: {
    customer: ["brinde_ventora"],
    vendor: ["taxa_3_8", "brinde_ventora"]
  },

 VENTORA_SUPREMO: {
    customer: ["trofeu", "frete_gratis_1_compra", "cupom_5_ventora_supremo"],
    vendor: ["trofeu", "taxa_3_5", "4_flash_sale", "1_venda_mes"]
}
};
/*
|--------------------------------------------------------------------------
| PEGAR RECOMPENSAS
|--------------------------------------------------------------------------
*/
export function getRewards(rank, role) {
  const rewards = REWARDS[rank];

  if (!rewards) return [];

  return rewards[role] || [];
}