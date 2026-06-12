'use client'

import { SectionHeader } from '@/components/ui/section-header'
import { formatCurrency } from '@/lib/utils'
import type { ArrData } from '@/lib/types'

interface ArrPacerProps {
  data: ArrData
}

export function ArrPacer({ data }: ArrPacerProps) {
  const currentPct = (data.current / data.stretch) * 100
  const minPct = (data.minimum / data.stretch) * 100

  const daysSinceStart = Math.floor(
    (new Date().getTime() - new Date('2026-06-12').getTime()) / (1000 * 60 * 60 * 24)
  )
  const sprintDays = 90
  const timeElapsedPct = Math.min((daysSinceStart / sprintDays) * 100, 100)
  const isAheadOfPace = currentPct >= timeElapsedPct

  return (
    <div className="bg-[#141C2E] border border-[#242E45] rounded-xl p-6">
      <SectionHeader
        title="ARR Sprint Pacer"
        subtitle={`90-day sprint · ${sprintDays - daysSinceStart} days remaining`}
      />

      <div className="flex items-end justify-between mb-3">
        <div>
          <p className="text-white text-3xl font-bold">{formatCurrency(data.current)}</p>
          <p className="text-[#8B95A8] text-sm mt-0.5">
            {isAheadOfPace
              ? 'Pacing ahead of sprint target'
              : 'Below sprint pace — acceleration required'}
          </p>
        </div>
        <div className="text-right">
          <p className="text-[#8B95A8] text-xs">Stretch goal</p>
          <p className="text-white font-semibold">{formatCurrency(data.stretch)}</p>
        </div>
      </div>

      {/* Progress bar */}
      <div className="relative h-4 bg-[#0B1120] rounded-full overflow-hidden">
        {/* Minimum target marker */}
        <div
          className="absolute top-0 bottom-0 w-0.5 bg-amber-400 z-10"
          style={{ left: `${minPct}%` }}
        />
        {/* Current progress */}
        <div
          className="h-full rounded-full transition-all duration-700"
          style={{
            width: `${currentPct}%`,
            background: 'linear-gradient(90deg, #5B21B6 0%, #7C3AED 100%)',
          }}
        />
        {/* Time elapsed indicator */}
        <div
          className="absolute top-0 bottom-0 w-0.5 bg-white/30 z-10"
          style={{ left: `${timeElapsedPct}%` }}
        />
      </div>

      {/* Legend */}
      <div className="flex items-center gap-6 mt-3 text-xs text-[#8B95A8]">
        <div className="flex items-center gap-1.5">
          <div className="w-2 h-2 rounded-full bg-violet-600" />
          <span>Current: {formatCurrency(data.current)} ({Math.round(currentPct)}%)</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-0.5 h-3 bg-amber-400" />
          <span>Minimum: {formatCurrency(data.minimum)}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-0.5 h-3 bg-white/30" />
          <span>Time elapsed: {Math.round(timeElapsedPct)}%</span>
        </div>
      </div>
    </div>
  )
}
