'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Smartphone, ArrowLeft, Send, Wallet, Building2, Info } from 'lucide-react'

import { getMpesaConsumerTariff, MPESA_MAX_AMOUNT, MPESA_TARIFF_URL, mpesaConsumerTariffs } from '@/lib/mpesa-consumer-tariffs'

const fmt = (n: number) =>
  new Intl.NumberFormat('en-KE', { style: 'currency', currency: 'KES', minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(n)

const QUICK = [500, 1000, 2500, 5000, 10000, 35000, 50000, 100000]

export default function MpesaCalculator() {
  const [rawInput, setRawInput] = useState('5000')
  const amount = rawInput === '' ? NaN : Number(rawInput)
  const tier = getMpesaConsumerTariff(amount)
  const results = [
    { id: 'send', label: 'Send money', sublabel: 'M-Pesa or another registered mobile wallet', icon: Send, fee: tier?.send ?? null, color: 'lime', note: 'This is the sender’s fee. Cashing out is a separate transaction.' },
    { id: 'withdraw', label: 'Withdraw at an agent', sublabel: 'Cash out from your own wallet', icon: Wallet, fee: tier?.agent ?? null, color: 'amber', note: 'Agent withdrawals start at KSh 50. ATM fees are separate.' },
    { id: 'paybill', label: 'Paybill', sublabel: 'Bill payment or bank deposit via Paybill', icon: Building2, fee: null, color: 'blue', note: 'Check the charge shown by M-Pesa or your bank before paying.' },
  ] as const

  return (
    <div className="min-h-screen bg-[#f1efe9] py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <Link href="/" className="inline-flex items-center gap-2 text-zinc-400 hover:text-[#ccff00] transition-colors mb-8 text-sm">
          <ArrowLeft className="w-4 h-4" /> Back to all tools
        </Link>

        <div className="text-center mb-10">
          <div className="w-16 h-16 bg-[#ccff00]/10 flex items-center justify-center mx-auto mb-4">
            <Smartphone className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl md:text-4xl font-space font-bold text-[#17271e] mb-2">M-Pesa Fee Calculator</h1>
          <p className="text-zinc-400 text-sm">Check the fee to send money or withdraw cash in Kenya. Paybill charges vary by biller.</p>
        </div>

        {/* Amount input */}
        <div className="bg-white/[0.02] border border-white/10 p-6 mb-6">
          <label htmlFor="mpesa-amount" className="block text-sm text-zinc-600 mb-3 font-medium">Amount (KES)</label>
          <div className="flex items-center gap-3 mb-4">
            <span className="text-zinc-500 font-semibold text-lg shrink-0">KES</span>
            <input
              id="mpesa-amount" type="number" min={1} max={MPESA_MAX_AMOUNT} step={1} inputMode="numeric"
              value={rawInput}
              onChange={e => setRawInput(e.target.value)}
              className="min-w-0 flex-1 bg-white border border-zinc-300 px-4 py-3 text-[#17271e] text-2xl font-bold focus:outline-none focus:border-[#ccff00] transition-colors"
            />
          </div>
          <input
            aria-label="Adjust amount in Kenyan shillings" type="range" min={100} max={MPESA_MAX_AMOUNT} step={100}
            value={tier ? Math.max(100, amount) : 100}
            onChange={e => setRawInput(e.target.value)}
            className="w-full accent-[#ccff00] mb-1"
          />
          <div className="flex justify-between text-xs text-zinc-600 mb-4">
            <span>KES 100</span><span>KES 250,000</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {QUICK.map(q => (
              <button key={q} onClick={() => setRawInput(String(q))}
                className={`px-3 py-1.5 rounded-lg text-xs transition-colors ${amount === q ? 'bg-[#ccff00]/30 text-[#b3e600] border border-[#ccff00]/50' : 'bg-white/5 text-zinc-400 hover:bg-white/10'}`}>
                {fmt(q)}
              </button>
            ))}
          </div>
        </div>

        {!tier && (
          <div className="mb-6 bg-red-500/10 border border-red-500/30  p-4 text-sm text-red-400 flex gap-2">
            <Info className="w-4 h-4 shrink-0 mt-0.5" />
            Enter a whole-shilling amount from KSh 1 to KSh 250,000.
          </div>
        )}

        {/* Side-by-side cards */}
        {tier && (
          <>
            <div className="grid sm:grid-cols-3 gap-4 mb-5">
              {results.map(r => {
                const isFree     = r.fee === 0
                const isNull     = r.fee === null
                const colorMap   = { lime: { ring: 'border-[#ccff00]/50 bg-white/[0.04]', icon: 'bg-[#ccff00]/20', text: 'text-[#ccff00]' }, amber: { ring: 'border-amber-500/50 bg-gradient-to-b from-amber-500/10 to-amber-900/10', icon: 'bg-amber-500/20', text: 'text-amber-400' }, blue: { ring: 'border-blue-500/50 bg-gradient-to-b from-blue-500/10 to-blue-900/10', icon: 'bg-blue-500/20', text: 'text-blue-400' } } as const
                const c = colorMap[r.color as keyof typeof colorMap]
                return (
                  <div key={r.id} className={`relative border p-5 ${c.ring}`}>
                    <div className={`w-10 h-10  flex items-center justify-center mb-3 ${c.icon}`}>
                      <r.icon className={`w-5 h-5 ${c.text}`} />
                    </div>
                    <h3 className="text-[#17271e] font-bold text-sm mb-0.5">{r.label}</h3>
                    <p className="text-zinc-500 text-xs mb-4">{r.sublabel}</p>
                    {isNull ? (
                      <p className="text-[#17271e] font-semibold text-sm">{r.id === 'paybill' ? 'Varies by biller' : 'Not available for this amount'}</p>
                    ) : (
                      <>
                        <div className="mb-1">
                          <span className="text-xs text-zinc-500">Fee</span>
                          <div className={`text-2xl font-black mt-0.5 ${isFree ? 'text-green-800' : 'text-[#17271e]'}`}>
                            {isFree ? 'FREE' : fmt(r.fee ?? 0)}
                          </div>
                        </div>
                        <div className="border-t border-white/10 pt-3 mt-3">
                          <span className="text-xs text-zinc-500">Total debited from wallet</span>
                          <div className="text-sm font-bold text-[#17271e] mt-0.5">{fmt(amount + (r.fee ?? 0))}</div>
                        </div>
                      </>
                    )}
                    <p className="text-xs text-zinc-600 mt-3 leading-relaxed">{r.note}</p>
                  </div>
                )
              })}
            </div>

          </>
        )}

        <div className="mt-6 rounded border border-zinc-300 bg-white p-4 text-sm text-zinc-700">
          Based on <a className="underline" href={MPESA_TARIFF_URL}>Safaricom’s consumer charges</a>. Check the actual fee before entering your PIN.
          {' '}See the <Link href="/blog/mpesa-charges-complete-fee-guide" className="underline">full M-Pesa fees guide</Link> for the table and Paybill explanation.
        </div>

        <div className="mt-6 overflow-x-auto rounded border border-zinc-300 bg-white p-4">
          <table className="w-full text-sm text-[#17271e]">
            <caption className="text-left font-bold pb-4">M-Pesa consumer fees (KES)</caption>
            <thead><tr className="border-b border-zinc-300">
              <th scope="col" className="text-left py-2 pr-2">Amount</th>
              <th scope="col" className="text-right py-2 px-2">Send</th>
              <th scope="col" className="text-right py-2 pl-2">Agent withdrawal</th>
            </tr></thead>
            <tbody>
              {mpesaConsumerTariffs.map(t => (
                <tr key={t.min} className={`border-b border-zinc-200 ${tier === t ? 'bg-lime-100 font-semibold' : ''}`}>
                  <th scope="row" className="text-left py-2 pr-2 font-medium">{t.min.toLocaleString('en-KE')}–{t.max.toLocaleString('en-KE')}</th>
                  <td className="py-2 px-2 text-right">{t.send === 0 ? 'Free' : t.send}</td>
                  <td className="py-2 pl-2 text-right">{t.agent ?? 'Not available'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      {/* Related tools */}
      <section className="mt-14 mb-2 max-w-4xl mx-auto px-4">
        <h2 className="text-sm font-semibold text-zinc-500 uppercase tracking-wider mb-4">Related tools</h2>
        <div className="grid sm:grid-cols-2 gap-3">
          <Link href="/remittance" className="flex items-start gap-3 bg-white/5 border border-white/10 hover:border-amber-400/30  p-4 transition-all group">
            <span className="text-xl shrink-0">🌍</span>
            <div>
              <p className="font-semibold text-white text-sm group-hover:text-amber-400 transition-colors">Remittance Comparison</p>
              <p className="text-zinc-500 text-xs mt-0.5">Best providers for sending money abroad</p>
            </div>
          </Link>
          <Link href="/paybill-directory" className="flex items-start gap-3 bg-white/5 border border-white/10 hover:border-amber-400/30  p-4 transition-all group">
            <span className="text-xl shrink-0">📋</span>
            <div>
              <p className="font-semibold text-white text-sm group-hover:text-amber-400 transition-colors">Paybill Directory</p>
              <p className="text-zinc-500 text-xs mt-0.5">Find any Paybill number in Kenya</p>
            </div>
          </Link>
          <Link href="/mpesa-to-bank" className="flex items-start gap-3 bg-white/5 border border-white/10 hover:border-amber-400/30  p-4 transition-all group">
            <span className="text-xl shrink-0">🏦</span>
            <div>
              <p className="font-semibold text-white text-sm group-hover:text-amber-400 transition-colors">M-Pesa to Bank Guide</p>
              <p className="text-zinc-500 text-xs mt-0.5">Transfer to Equity, KCB, Coop and more</p>
            </div>
          </Link>
          <Link href="/ussd-codes" className="flex items-start gap-3 bg-white/5 border border-white/10 hover:border-amber-400/30  p-4 transition-all group">
            <span className="text-xl shrink-0">📱</span>
            <div>
              <p className="font-semibold text-white text-sm group-hover:text-amber-400 transition-colors">M-Pesa USSD Codes</p>
              <p className="text-zinc-500 text-xs mt-0.5">Every shortcode you need</p>
            </div>
          </Link>
        </div>
      </section>

      </div>
    </div>
  )
}
