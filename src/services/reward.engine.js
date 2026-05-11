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

  PRATA_1: {
    customer: ["frete_gratis_250", "cupom_4"],
    vendor: ["taxa_4_6", "2_flash_sale"]
  },

  OURO_1: {
    customer: ["cupom_5_semanal"],
    vendor: ["taxa_0_proxima_venda"]
  },

  DIAMANTE_1: {
    customer: ["cupom_10", "frete_gratis", "boost_3"],
    vendor: ["taxa_0_proxima_venda", "3_flash_sale"]
  },

  MESTRE_SUPREMO: {
    customer: ["trofeu", "cupom_especial"],
    vendor: ["taxa_3_5", "4_flash_sale", "1_venda_mes"]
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