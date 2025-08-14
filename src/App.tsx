import './App.css'
import { useEffect, useState } from 'react'
type AnyProps = any

function StatDisplay({ title, subtitle, value }: AnyProps) {
  return (
    <div className="bg-white/3 border border-white/10 rounded-xl p-5 h-40 flex flex-col justify-between">
      <div>
        <div className="text-purple-200 font-semibold text-lg leading-tight">{title}</div>
        <div className="text-white/60 text-sm mt-1">{subtitle}</div>
      </div>

      {/* center the value both horizontally and vertically in the remaining space */}
      <div className="flex-1 flex items-center justify-center">
        <div className="text-purple-300 font-extrabold text-4xl md:text-6xl leading-tight text-center">{value}</div>
      </div>
    </div>
  )
}

function App() {

    const [totalSupply, setTotalSupply] = useState<string>('—')

    useEffect(() => {
      const endpoint = 'https://indexer.dev.hyperindex.xyz/837b74b/v1/graphql'
      const query = `query TotalSupply {
                        TotalSupplySnapshot(limit: 1, order_by: { blockNumber: desc }) {
                          id
                          totalSupply
                          blockNumber
                        }
                      }`;

    async function fetchSupply() {
      try {
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ query })
        })
        if (!res.ok) throw new Error('Network error: ' + res.status)
        const data = await res.json()
        const snapshot = data && data.data && data.data.TotalSupplySnapshot && data.data.TotalSupplySnapshot[0]
        const raw = snapshot && snapshot.totalSupply
        if (raw) setTotalSupply(formatTokenAmountFrom18(raw))
        else setTotalSupply('—')
      } catch (e) {
        // eslint-disable-next-line no-console
        console.error('Failed to fetch totalSupply', e)
        setTotalSupply('—')
      }
    }

    fetchSupply()
  }, [])

  // format token amount where `raw` is integer string representing value with 18 decimals
  function formatTokenAmountFrom18(raw: string): string {
    try {
      // use BigInt to avoid precision loss
      const denom = BigInt('1000000000000000000')
      const bi = BigInt(raw)
      const intPartBI = bi / denom
      const remBI = bi % denom

      // compute a floating value for human-friendly comparisons
      const intPartNum = Number(intPartBI)
      const frac = Number(remBI) / 1e18
      const value = intPartNum + frac // may lose precision on extremely large numbers, but OK for display

      if (value >= 1000000) {
        return formatShort(value / 1000000) + 'M'
      }
      if (value >= 1000) {
        return formatShort(value / 1000) + 'k'
      }

      // for smaller numbers show up to 4 decimals if <1, otherwise comma-separated int
      if (value < 1) {
        return parseFloat(value.toFixed(4)).toString()
      }

      return numberWithCommas(Math.floor(value))
    } catch (e) {
      console.error('format error', e)
      return '—'
    }
  }

  function formatShort(n: number): string {
    // round to 1 decimal if <100, otherwise no decimals
    if (n >= 100) return Math.round(n).toString()
    const rounded = Math.round(n * 10) / 10
    if (Math.abs(rounded - Math.round(rounded)) < 1e-9) return Math.round(rounded).toString()
    return String(rounded)
  }

  function numberWithCommas(x: number) {
    // use Intl.NumberFormat to avoid regex in the document
    return new Intl.NumberFormat('en-US').format(x)
  }

  return (
    <>
      <div className="min-h-screen bg-black p-6">
        <div className="max-w-6xl mx-auto space-y-6">

          {/* Top small stats: stack on mobile, 3 cols on md+ */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <StatDisplay title="kHYPE Total Supply"  value={totalSupply} />
            <StatDisplay title="Exchange Rate" subtitle="Current kHYPE/HYPE Exchange Rate" value="1,024" />
            <StatDisplay title="Validator Count" subtitle="Number of validtor Kinetiq delegates to" value="87" />
          </div>

          {/* Second row: stack on mobile, 3 cols on md+ */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <StatDisplay title="APY" subtitle="Current APY Kinetiq gives" value="4,210" />
            <StatDisplay title="Dominance" subtitle="kHYPE Dominance in HyperLiquid Staking" value="12" />
            <StatDisplay title="TBD" subtitle="subtitle can be whole width" value="999" />
          </div>

          {/* Large full-width chart box */}
          <div className="bg-white/5 border border-white/10 rounded-xl h-56"></div>

          {/* Two columns: left table, right top holders */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white/5 border border-white/10 rounded-xl h-40"></div>
            <div className="bg-white/5 border border-white/10 rounded-xl h-40"></div>
          </div>

          {/* Two small charts side by side */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white/5 border border-white/10 rounded-xl h-44"></div>
            <div className="bg-white/5 border border-white/10 rounded-xl h-44"></div>
          </div>

          {/* Wide table */}
          <div className="bg-white/5 border border-white/10 rounded-xl h-40"></div>

          {/* Fee tracking area */}
          <div className="bg-white/5 border border-white/10 rounded-xl h-48"></div>

          {/* LST exchange rate */}
          <div className="bg-white/5 border border-white/10 rounded-xl h-36"></div>

          {/* Validator stake row with small image box on right */}
          <div className="grid grid-cols-1 gap-4">
            <div className="flex items-center bg-white/5 border border-white/10 rounded-xl h-44 p-4">
              <div className="flex-1 h-full"></div>
              <div className="w-48 h-32 bg-white/6 rounded ml-4"></div>
            </div>
          </div>

          {/* Daily deposits/withdrawals amount */}
          <div className="bg-white/5 border border-white/10 rounded-xl h-28"></div>

          {/* Daily unique addresses */}
          <div className="bg-white/5 border border-white/10 rounded-xl h-28"></div>

          {/* Mints & Burns bar chart */}
          <div className="bg-white/5 border border-white/10 rounded-xl h-36"></div>

          {/* Bottom two small boxes */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white/5 border border-white/10 rounded-xl h-36"></div>
            <div className="bg-white/5 border border-white/10 rounded-xl h-36"></div>
          </div>

        </div>
      </div>
    </>
  )
}

export default App
