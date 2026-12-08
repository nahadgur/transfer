import type { BlogPost } from './blog-data'
import { MPESA_TARIFF_POSTER_URL, MPESA_TARIFF_URL, mpesaConsumerTariffs } from './mpesa-consumer-tariffs'

const formatTariffAmount = (amount: number) => amount.toLocaleString('en-KE')
const consumerTariffRows = mpesaConsumerTariffs.map(({ min, max, send, agent }) =>
  `<tr><th scope="row">${formatTariffAmount(min)}–${formatTariffAmount(max)}</th><td>${send || 'Free'}</td><td>${agent ?? 'Not available'}</td></tr>`
).join('')

export const blogTransfer4A: BlogPost[] = [
  {
    id: 101,
    title: 'M-Pesa Fees in Kenya: Sending, Withdrawals and Paybill Costs',
    slug: 'mpesa-charges-complete-fee-guide',
    metaTitle: 'M-Pesa Charges Kenya: Send, Withdraw & Paybill Guide',
    metaDescription: 'See M-Pesa send and agent withdrawal charges by amount in Kenya, how Paybill fees differ, and what to check before paying.',
    category: 'Transfer',
    calculator: 'mpesa-calculator',
    relatedSlugs: [
      'mpesa-vs-airtel-money-which-is-cheaper',
      'rtgs-vs-mpesa-large-amounts',
      'how-to-pay-kplc-nhif-nssf-via-mpesa',
    ],
    featuredImage: null,
    content: `<p><a href="#mpesa-fee-table">Jump to the M-Pesa fee table</a> · <a href="${MPESA_TARIFF_URL}">Check Safaricom’s official tariff</a> · <a href="/mpesa-calculator">Calculate your fee</a></p>
<p>Sending KSh 5,000 to a registered mobile wallet costs KSh 57. Withdrawing KSh 5,000 at an M-Pesa agent costs KSh 69. These are separate transactions: receiving money in your wallet does not automatically cash it out. Paybill charges depend on the biller.</p>
<h2 id="mpesa-fee-table" class="scroll-mt-24" tabindex="-1">M-Pesa send and agent withdrawal charges in Kenya</h2>
<p>Reference table reviewed <time datetime="2026-12-01">1 December 2026</time> against <a href="${MPESA_TARIFF_URL}">Safaricom’s consumer tariff</a> and a <a href="${MPESA_TARIFF_POSTER_URL}">copy of its printed tariff poster</a> hosted by a third party and confirm the fee displayed before entering your PIN. This table covers domestic sends to registered mobile wallets and cash withdrawals at M-Pesa agents, not Paybill, ATM, international transfers or Fuliza.</p>
<div class="overflow-x-auto"><table><caption>Consumer transaction charges in Kenyan shillings</caption><thead><tr><th scope="col">Amount (KSh)</th><th scope="col">Send (KSh)</th><th scope="col">Agent withdrawal (KSh)</th></tr></thead><tbody>${consumerTariffRows}</tbody></table></div>
<p>For your exact amount, use the <a href="/mpesa-calculator">M-Pesa fee calculator</a>. If a recipient wants KSh 5,000 in cash, the withdrawal fee comes out of their wallet too. If you send more to cover it, check the sending fee again: the larger amount may cross a tariff band.</p>
<h2>Paybill and Buy Goods transactions</h2><p>A Paybill payment is not automatically free. The customer's charge depends on the relevant business tariff and payment arrangement; businesses can bear charges in other arrangements. A bank deposit may also have bank-specific costs. Check the receiving organisation's current payment instructions and any charges shown before confirming. Do not use unverified Paybill numbers received through unsolicited messages.</p>
<h2>How much money can you send?</h2><p>M-Pesa has published a maximum single-transaction value of KSh 250,000 and a daily transaction value limit of KSh 500,000 for ordinary accounts, subject to product and account restrictions. Confirm the active limits with Safaricom before moving large amounts. A transaction limit is not the same as the amount remaining available in your wallet.</p>
<h2>Fuliza and borrowing costs</h2><p>Fuliza is a separate overdraft product and its access and maintenance fees cannot be inferred from ordinary send-money charges. Review the specific offer and terms in your Safaricom interface before borrowing. Interest, excise duty and maintenance fees can affect the total cost.</p>
<h2>How to compare payment options</h2><ol><li>Identify the exact transaction type and recipient.</li><li>Enter the amount using the relevant official app or USSD menu.</li><li>Read the fee shown before entering your PIN.</li><li>For bank payments, check the receiving bank's fee as well.</li><li>Keep the confirmation message and transaction reference.</li></ol>
<h2>Frequently asked questions</h2><h3>Are all M-Pesa Paybill payments free?</h3><p>No. The tariff depends on the receiving business's configuration, and some charges may be passed to the customer.</p><h3>Do fees stay constant all year?</h3><p>Not necessarily. Refer to Safaricom's currently published tariff and the charge presented at checkout.</p><h3>What is the largest single ordinary M-Pesa transfer?</h3><p>Safaricom has published KSh 250,000, subject to the conditions applicable to your account.</p><p><em>Last reviewed: 1 December 2026. For exact charges use the M-Pesa confirmation screen and Safaricom's current terms.</em></p>`,
    lastReviewedAt: '2026-12-01',
    },

  // ── Post 2: M-Pesa vs Airtel Money ──────────────────────────────────────
  {
    id: 102,
    title: 'M-Pesa vs Airtel Money: Which Costs Less in Kenya?',
    slug: 'mpesa-vs-airtel-money-which-is-cheaper',
    metaTitle: 'M-Pesa vs Airtel Money Kenya: Charges Compared',
    metaDescription: 'Compare M-Pesa and Airtel Money transaction types, charges and coverage without relying on outdated fee tables.',
    category: 'Transfer',
    calculator: 'mpesa-calculator',
    relatedSlugs: [
      'mpesa-charges-complete-fee-guide',
      'rtgs-vs-mpesa-large-amounts',
      'how-to-pay-kplc-nhif-nssf-via-mpesa',
    ],
    featuredImage: null,
    content: `<h2>M-Pesa versus Airtel Money in Kenya</h2><p>Neither service is universally cheaper: the result depends on the amount, recipient network, transaction type, any active promotion and the tariff in effect at the time. Rather than declaring an unsupported winner, compare the actual fee shown before approving a payment.</p><h2>Compare like for like</h2><table><thead><tr><th>Transaction</th><th>What to check</th></tr></thead><tbody><tr><td>Send within the same wallet network</td><td>Fee band, recipient details and transaction limit</td></tr><tr><td>Send between mobile money networks</td><td>Interoperability support and cross-network fee</td></tr><tr><td>Withdraw at an agent</td><td>Cash-out tariff and whether an agent is available</td></tr><tr><td>Paybill or merchant till</td><td>Biller acceptance, the customer tariff and payment reference</td></tr></tbody></table><h2>Coverage and access</h2><p>M-Pesa's large Kenyan merchant and agent network can be a practical advantage, while Airtel Money may be convenient for customers and merchants already using Airtel. Availability is just as important as a headline transaction fee: an apparently cheaper wallet is not useful when the recipient or biller cannot accept the payment.</p><h2>How to find the real cost</h2><ol><li>Choose the same amount and transaction purpose on both platforms.</li><li>Confirm recipient eligibility and any interoperability restrictions.</li><li>Compare the charge displayed by each provider, including any merchant cost.</li><li>For cash withdrawals, compare the separate agent fees.</li><li>Check limits and the expected confirmation time before sending.</li></ol><h2>Can I send money from M-Pesa to Airtel Money?</h2><p>Mobile-money interoperability supports certain cross-network transfers, but the currently available channels, recipient validation and limits should be checked directly in the provider's app. If a menu does not offer the intended destination, do not try an unofficial intermediary.</p><p>For M-Pesa's published 2023 transaction-limit increases and current published terms, see <a href="https://www.safaricom.co.ke/media-center-landing/press-releases/safaricom-gets-approval-to-increase-m-pesa-transaction-limits-to-ksh-250-000" rel="nofollow noopener">Safaricom's official notice</a>. For the different cash and wallet transaction types, see our <a href="/blog/mpesa-charges-complete-fee-guide">M-Pesa sending and withdrawal charges</a>.</p><p><em>Reviewed 22 October 2026. Charges and access can change; always confirm the live quote and product terms before paying.</em></p>`,
    lastReviewedAt: '2026-10-22'
  },

  // ── Post 3: RTGS vs M-Pesa ──────────────────────────────────────────────
  {
    id: 103,
    title: 'RTGS vs M-Pesa for Large Transfers in Kenya',
    slug: 'rtgs-vs-mpesa-large-amounts',
    metaTitle: 'RTGS vs M-Pesa Kenya: Limits, Speed and Fees',
    metaDescription: 'Learn when RTGS, PesaLink or M-Pesa makes sense for large Kenyan payments and which fees and limits to verify.',
    category: 'Transfer',
    calculator: 'bank-transfer',
    relatedSlugs: [
      'mpesa-charges-complete-fee-guide',
      'mpesa-vs-airtel-money-which-is-cheaper',
      'how-to-pay-kplc-nhif-nssf-via-mpesa',
    ],
    featuredImage: null,
    content: `<h2>RTGS or M-Pesa for a large transfer?</h2><p>For a high-value payment, the best method depends on its size, destination, cut-off time and your bank's requirements. Do not compare a fixed nationwide RTGS price with one M-Pesa fee: banks set different charges and channels.</p><h2>M-Pesa transaction limits</h2><p>Safaricom announced a KSh 250,000 maximum single transaction and a KSh 500,000 daily value limit for ordinary M-Pesa transactions. Different wallet or business-account restrictions can apply. <a href="https://www.safaricom.co.ke/media-center-landing/press-releases/safaricom-gets-approval-to-increase-m-pesa-transaction-limits-to-ksh-250-000" rel="nofollow noopener">Read Safaricom's limit notice</a>.</p><h2>How bank-transfer methods differ</h2><table><thead><tr><th>Method</th><th>Typical use</th><th>Important qualification</th></tr></thead><tbody><tr><td>RTGS</td><td>Bank-to-bank payments requiring formal settlement</td><td>Processing hours, bank tariff and limits differ</td></tr><tr><td>PesaLink</td><td>Fast account-to-account payments</td><td>Network limit is up to KSh 999,999; your bank may impose a lower limit</td></tr><tr><td>M-Pesa</td><td>Mobile wallet payments and eligible merchant payments</td><td>Published ordinary limit is KSh 250,000 per transfer</td></tr></tbody></table><p>PesaLink's <a href="https://pesalink.co.ke/resource-center/faqs" rel="nofollow noopener">official FAQs</a> explain that its transfer charges are set by each bank.</p><h2>Checklist before paying</h2><ol><li>Ask the recipient whether they want a bank transfer or wallet payment.</li><li>Compare the total fee and clearing time shown by your bank.</li><li>For property or vehicle purchases, independently verify legal ownership and the beneficiary's bank details.</li><li>Use the receiving institution's official procedures for confirmation and transaction references.</li><li>Retain evidence of payment and reconcile settlement before treating a transfer as complete.</li></ol><p>Read our <a href="/bank-transfer/">bank transfer method comparison</a> for current-fee confirmation guidance.</p><p><em>Reviewed 22 October 2026. Charges and access can change; always confirm the live quote and product terms before paying.</em></p>`,
    lastReviewedAt: '2026-10-22'
  },

  // ── Post 4: WorldRemit vs Remitly vs Wise ───────────────────────────────
  {
    id: 111,
    title: 'Wise vs Remitly vs WorldRemit: Sending Money to Kenya',
    slug: 'worldremit-vs-remitly-vs-wise-hidden-costs-kenya',
    metaTitle: 'Wise vs Remitly vs WorldRemit Kenya: Compare Costs',
    metaDescription: 'Compare Wise, Remitly and WorldRemit transfers to Kenya by recipient KES, exchange-rate margin, fees and payout method.',
    category: 'Transfer',
    calculator: 'remittance',
    relatedSlugs: [
      'mpesa-charges-complete-fee-guide',
      'mpesa-vs-airtel-money-which-is-cheaper',
      'rtgs-vs-mpesa-large-amounts',
    ],
    featuredImage: null,
    content: `<h2>Wise, Remitly and WorldRemit: how should you compare them?</h2><p>There is no universally cheapest remittance provider for Kenya. The cheapest service for one amount or route can be dearer for another. Quotes vary according to where funds originate, how they are funded, whether the recipient wants M-Pesa or a bank deposit, exchange-rate margin, transfer fee and promotion eligibility.</p><h2>The number that actually matters</h2><p>Compare the amount in Kenyan shillings that the beneficiary receives for the same total sender cost. Looking only at a claimed zero-fee offer can hide an exchange-rate margin. Likewise, a provider quoting a separate fee might still deliver more shillings.</p><h2>A practical comparison table</h2><table><thead><tr><th>Provider</th><th>Check before sending</th></tr></thead><tbody><tr><td>Wise</td><td>Final fee, quoted exchange rate, eligible payout options and delivery time</td></tr><tr><td>Remitly</td><td>New-customer offers versus recurring rates, transfer speed and receiving channel</td></tr><tr><td>WorldRemit</td><td>Sending-country availability, M-Pesa or bank delivery, payment method and quoted total</td></tr></tbody></table><p>WorldRemit's <a href="https://www.worldremit.com/en-gb/kenya" rel="nofollow noopener">Kenya transfer page</a> displays a quote based on the sending amount, receiving method, rate, fee and transfer time.</p><h2>How to compare in five minutes</h2><ol><li>Select the same sending country and funding currency.</li><li>Enter the same total sender outlay, including any card or bank funding charges.</li><li>Choose the same recipient payout method in Kenya.</li><li>Compare exact KES to be received and the estimated transfer time.</li><li>Before confirming, recheck recipient details, provider terms, and the exchange rate locked for the transfer.</li></ol><h2>Watch for promotions and withdrawal fees</h2><p>A first-transfer promotion is not a permanent fee reduction. Recipients who cash out from a wallet may face an additional local withdrawal charge, separate from the remittance itself. Do not rely on old fixed-margin tables claiming an exact winner for all routes.</p><p>For more country routes see <a href="/send-money-to-kenya/">Send Money to Kenya</a>, and for reference-only comparison see <a href="/remittance/">our remittance tool</a>.</p><p><em>Reviewed 22 October 2026. Charges and access can change; always confirm the live quote and product terms before paying.</em></p>`,
    lastReviewedAt: '2026-10-22'
  },
]
