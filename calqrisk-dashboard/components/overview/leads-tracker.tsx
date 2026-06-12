'use client'

import { SectionHeader } from '@/components/ui/section-header'
import type { LeadsData } from '@/lib/types'

interface LeadsTrackerProps {
  data: LeadsData
}

export function LeadsTracker({ data }: LeadsTrackerProps) {
  const pct = Math.round((data.current / data.target) * 100)
  const remaining = data.target - data.current
  const daysRemaining = Math.floor(
    (new Date('2026-09-09').getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24)
  )
  const requiredRunRate = daysRemaining > 0 ? Math.ceil((remaining / daysRemaining) * 7) : 0

  return (
    <div className="bg-[#141C2E] border border-[#242E45] rounded-xl p-6 flex flex-col">
      <SectionHeader
        title="Qualified Leads"
        subtitle="Towards 40-lead sprint target"
      />

      <div className="flex items-center justify-center flex-1 my-4">
        <div className="relative w-32 h-32">
          <svg viewBox="0 0 120 120" className="w-full h-full -rotate-90">
            <circle
              cx="60" cy="60" r="50"
              fill="none"
              stroke="#0B1120"
              strokeWidth="12"
            />
            <circle
              cx="60" cy="60" r="50"
              fill="none"
              stroke="url(#leadGradient)"
              strokeWidth="12"
              strokeLinecap="round"
              strokeDasharray={`${2 * Math.PI * 50}`}
              strokeDashoffset={`${2 * Math.PI * 50 * (1 - pct / 100)}`}
              className="transition-all duration-700"
            />
            <defs>
              <linearGradient id="leadGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#5B21B6" />
                <stop offset="100%" stopColor="#7C3AED" />
              </linearGradient>
            </defs>
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-white text-3xl font-bold leading-none">{data.current}</span>
            <span className="text-[#8B95A8] text-xs mt-1">of {data.target}</span>
          </div>
        </div>
      </div>

      <div className="space-y-2 border-t border-[#242E45] pt-4">
        <div className="flex justify-between text-xs">
          <span className="text-[#8B95A8]">Sprint progress</span>
          <span className="text-white font-medium">{pct}%</span>
        </div>
        <div className="flex justify-between text-xs">
          <span className="text-[#8B95A8]">Required weekly run rate</span>
          <span className={requiredRunRate > 3 ? 'text-amber-400 font-medium' : 'text-emerald-400 font-medium'}>
            {requiredRunRate}/week
          </span>
        </div>
      </div>
    </div>
  )
}
