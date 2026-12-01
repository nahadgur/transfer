// Consumer wallet sends and cash withdrawals at M-PESA agents only.
// Figures match Safaricom's printed agent tariff and November 2026 cross-checks.
export const MPESA_TARIFF_URL = 'https://safaricom.co.ke/personal/m-pesa/mpesa-charges'
export const MPESA_TARIFF_POSTER_URL = 'https://thebestinkenya.co.ke/wp-content/uploads/2025/01/M-PESA-charges.webp'
export const MPESA_MAX_AMOUNT = 250_000

export const mpesaConsumerTariffs = [
  { min: 1, max: 49, send: 0, agent: null },
  { min: 50, max: 100, send: 0, agent: 11 },
  { min: 101, max: 500, send: 7, agent: 29 },
  { min: 501, max: 1_000, send: 13, agent: 29 },
  { min: 1_001, max: 1_500, send: 23, agent: 29 },
  { min: 1_501, max: 2_500, send: 33, agent: 29 },
  { min: 2_501, max: 3_500, send: 53, agent: 52 },
  { min: 3_501, max: 5_000, send: 57, agent: 69 },
  { min: 5_001, max: 7_500, send: 78, agent: 87 },
  { min: 7_501, max: 10_000, send: 90, agent: 115 },
  { min: 10_001, max: 15_000, send: 100, agent: 167 },
  { min: 15_001, max: 20_000, send: 105, agent: 185 },
  { min: 20_001, max: 35_000, send: 108, agent: 197 },
  { min: 35_001, max: 50_000, send: 108, agent: 278 },
  { min: 50_001, max: MPESA_MAX_AMOUNT, send: 108, agent: 309 },
] as const

export function getMpesaConsumerTariff(amount: number) {
  if (!Number.isInteger(amount)) return undefined
  return mpesaConsumerTariffs.find(tier => amount >= tier.min && amount <= tier.max)
}
