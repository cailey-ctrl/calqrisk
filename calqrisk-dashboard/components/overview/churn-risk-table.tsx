'use client'

import { SectionHeader } from '@/components/ui/section-header'
import { formatCurrency } from '@/lib/utils'
import type { ChurnRiskClient } from '@/lib/types'
import { AlertTriangle, Clock, Shield } from 'lucide-react'
import { cn } from '@/lib/utils'

interface ChurnRiskTableProps {
  data: ChurnRiskClient[]
}

const urgencyConfig = {
  high: { label: 'High Risk', icon: AlertTriangle, class: 'text-red-400 bg-red-400/10 border-red-400/20' },
  medium: { label: 'Monitor', icon: Clock, class: 'text-amber-400 bg-amber-400/10 border-amber-400/20' },
  low: { label: 'Stable', icon: Shield, class: 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20' },
}

const windowLabel = {
  '12-15': 'Month 12-15',
  '18-30': 'Month 18-30',
}

export function ChurnRiskTable({ data }: ChurnRiskTableProps) {
  const highRisk = data.filter((c) => c.urgency === 'high').length
  const totalArr = data.reduce((sum, c) => sum + c.currentArr, 0)

  return (
    <div className="bg-[#141C2E] border border-[#242E45] rounded-xl p-6">
      <SectionHeader
        title="Churn Risk Accounts"
        subtitle={`${data.length} accounts in active retention windows — ${formatCurrency(totalArr)} ARR at risk`}
        action={
          <div className="flex items-center gap-1.5 bg-red-400/10 border border-red-400/20 rounded-lg px-3 py-1.5">
            <AlertTriangle className="w-3.5 h-3.5 text-red-400" />
            <span className="text-red-400 text-xs font-medium">{highRisk} require immediate action</span>
          </div>
        }
      />

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-[#242E45]">
              {['Client', 'Sector', 'Tenure', 'ARR', 'Risk Window', 'Required Action', 'Status'].map((h) => (
                <th key={h} className="text-left text-[#8B95A8] text-xs font-medium uppercase tracking-wider pb-3 pr-4">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.map((client, i) => {
              const urgency = urgencyConfig[client.urgency]
              const Icon = urgency.icon
              return (
                <tr
                  key={client.id}
                  className={cn('border-b border-[#242E45]/50', i === data.length - 1 && 'border-b-0')}
                >
                  <td className="py-3.5 pr-4">
                    <p className="text-white text-sm font-medium">{client.name}</p>
                  </td>
                  <td className="py-3.5 pr-4">
                    <p className="text-[#8B95A8] text-sm">{client.sector}</p>
                  </td>
                  <td className="py-3.5 pr-4">
                    <p className="text-white text-sm">{client.tenure}</p>
                  </td>
                  <td className="py-3.5 pr-4">
                    <p className="text-white text-sm font-medium">{formatCurrency(client.currentArr)}</p>
                  </td>
                  <td className="py-3.5 pr-4">
                    <span className="text-xs text-violet-300 bg-violet-500/10 border border-violet-500/20 px-2 py-1 rounded-md">
                      {windowLabel[client.riskWindow]}
                    </span>
                  </td>
                  <td className="py-3.5 pr-4 max-w-xs">
                    <p className="text-[#8B95A8] text-sm">{client.requiredAction}</p>
                  </td>
                  <td className="py-3.5">
                    <span className={cn('flex items-center gap-1.5 text-xs font-medium border px-2 py-1 rounded-md w-fit', urgency.class)}>
                      <Icon className="w-3 h-3" />
                      {urgency.label}
                    </span>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}
