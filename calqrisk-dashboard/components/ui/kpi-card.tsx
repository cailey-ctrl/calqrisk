'use client'

import { cn } from '@/lib/utils'
import { TrendingUp, TrendingDown, Minus } from 'lucide-react'

interface KpiCardProps {
  label: string
  value: string
  target?: string
  trendLabel?: string
  trend?: 'up' | 'down' | 'flat'
  status?: 'on-track' | 'at-risk' | 'behind'
  className?: string
}

const statusColors = {
  'on-track': 'text-emerald-400',
  'at-risk': 'text-amber-400',
  'behind': 'text-red-400',
}

const TrendIcon = ({ trend }: { trend: 'up' | 'down' | 'flat' }) => {
  if (trend === 'up') return <TrendingUp className="w-3.5 h-3.5" />
  if (trend === 'down') return <TrendingDown className="w-3.5 h-3.5" />
  return <Minus className="w-3.5 h-3.5" />
}

export function KpiCard({ label, value, target, trendLabel, trend = 'flat', status = 'on-track', className }: KpiCardProps) {
  return (
    <div className={cn('bg-[#141C2E] border border-[#242E45] rounded-xl p-5', className)}>
      <p className="text-[#8B95A8] text-xs font-medium uppercase tracking-wider mb-2">{label}</p>
      <p className="text-white text-2xl font-bold leading-none">{value}</p>
      {target && (
        <p className="text-[#8B95A8] text-xs mt-1">Target: {target}</p>
      )}
      {trendLabel && trend && (
        <div className={cn('flex items-center gap-1 mt-3 text-xs', statusColors[status])}>
          <TrendIcon trend={trend} />
          <span>{trendLabel}</span>
        </div>
      )}
    </div>
  )
}
