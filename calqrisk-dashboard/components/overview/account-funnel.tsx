'use client'

import { SectionHeader } from '@/components/ui/section-header'
import type { FunnelStage } from '@/lib/types'

interface AccountFunnelProps {
  data: FunnelStage[]
}

export function AccountFunnel({ data }: AccountFunnelProps) {
  const max = data[0].count

  return (
    <div className="bg-[#141C2E] border border-[#242E45] rounded-xl p-6">
      <SectionHeader
        title="Target Account Funnel"
        subtitle="95 named accounts across Ireland, UK, and Luxembourg"
      />

      <div className="space-y-3">
        {data.map((stage, index) => {
          const widthPct = (stage.count / max) * 100
          const prevCount = index > 0 ? data[index - 1].count : null
          const conversionRate = prevCount ? Math.round((stage.count / prevCount) * 100) : null

          return (
            <div key={stage.stage}>
              <div className="flex items-center gap-3 mb-1.5">
                <span className="text-[#8B95A8] text-xs w-28 shrink-0">{stage.stage}</span>
                <div className="flex-1 h-10 bg-[#0B1120] rounded-lg overflow-hidden">
                  <div
                    className="h-full rounded-lg flex items-center px-4 transition-all duration-500"
                    style={{
                      width: `${widthPct}%`,
                      background: stage.color === '#10B981'
                        ? 'linear-gradient(90deg, #065F46, #10B981)'
                        : `linear-gradient(90deg, ${stage.color}CC, ${stage.color})`,
                    }}
                  >
                    <span className="text-white font-bold text-sm">{stage.count}</span>
                  </div>
                </div>
                {conversionRate !== null && (
                  <span className="text-[#8B95A8] text-xs w-16 text-right shrink-0">
                    {conversionRate}% conv.
                  </span>
                )}
              </div>
            </div>
          )
        })}
      </div>

      <div className="mt-5 pt-4 border-t border-[#242E45] grid grid-cols-3 gap-4">
        <div className="text-center">
          <p className="text-white font-semibold text-lg">{data[1].count}</p>
          <p className="text-[#8B95A8] text-xs mt-0.5">Accounts engaged</p>
        </div>
        <div className="text-center border-x border-[#242E45]">
          <p className="text-white font-semibold text-lg">{data[2].count}</p>
          <p className="text-[#8B95A8] text-xs mt-0.5">Demos booked</p>
        </div>
        <div className="text-center">
          <p className="text-emerald-400 font-semibold text-lg">{data[3].count}</p>
          <p className="text-[#8B95A8] text-xs mt-0.5">Closed-Won</p>
        </div>
      </div>
    </div>
  )
}
