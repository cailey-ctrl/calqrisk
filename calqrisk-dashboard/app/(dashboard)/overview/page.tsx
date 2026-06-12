import { ArrPacer } from '@/components/overview/arr-pacer'
import { LeadsTracker } from '@/components/overview/leads-tracker'
import { AccountFunnel } from '@/components/overview/account-funnel'
import { ChurnRiskTable } from '@/components/overview/churn-risk-table'
import { SprintMetrics } from '@/components/overview/sprint-metrics'
import {
  arrData,
  leadsData,
  accountFunnelData,
  churnRiskClients,
  sprintMetrics,
} from '@/lib/mock-data'

export default function OverviewPage() {
  return (
    <div className="px-8 py-8 space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-white text-2xl font-bold">Growth Sprint Overview</h1>
          <p className="text-[#8B95A8] text-sm mt-1">
            90-day sprint · June – September 2026 · €395k – €665k new ARR target
          </p>
        </div>
        <div className="flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/20 rounded-lg px-3 py-2">
          <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-emerald-400 text-xs font-medium">Mock data active</span>
        </div>
      </div>

      {/* Sprint KPI strip */}
      <SprintMetrics data={sprintMetrics} />

      {/* ARR Pacer + Leads Tracker */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <ArrPacer data={arrData} />
        </div>
        <div>
          <LeadsTracker data={leadsData} />
        </div>
      </div>

      {/* Account Funnel */}
      <AccountFunnel data={accountFunnelData} />

      {/* Churn Risk Table */}
      <ChurnRiskTable data={churnRiskClients} />
    </div>
  )
}
