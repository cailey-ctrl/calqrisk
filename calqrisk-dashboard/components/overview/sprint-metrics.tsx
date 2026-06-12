'use client'

import { KpiCard } from '@/components/ui/kpi-card'
import type { SprintMetric } from '@/lib/types'

interface SprintMetricsProps {
  data: SprintMetric[]
}

export function SprintMetrics({ data }: SprintMetricsProps) {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {data.map((metric) => (
        <KpiCard
          key={metric.label}
          label={metric.label}
          value={metric.unit ? `${metric.value}${metric.unit}` : metric.value}
          target={metric.unit ? `${metric.target}${metric.unit}` : metric.target}
          trendLabel={metric.trendValue}
          trend={metric.trend}
          status={metric.status}
        />
      ))}
    </div>
  )
}
