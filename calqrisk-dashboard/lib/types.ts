export interface ArrData {
  current: number
  minimum: number
  stretch: number
  updatedAt: string
}

export interface LeadsData {
  current: number
  target: number
  monthlyRun: number
  updatedAt: string
}

export interface FunnelStage {
  stage: string
  count: number
  color: string
}

export interface ChurnRiskClient {
  id: string
  name: string
  sector: string
  tenure: string
  tenureMonths: number
  currentArr: number
  riskWindow: '12-15' | '18-30'
  lastContact: string
  requiredAction: string
  urgency: 'high' | 'medium' | 'low'
}

export interface SprintMetric {
  label: string
  value: string
  target: string
  unit: string
  trend: 'up' | 'down' | 'flat'
  trendValue: string
  status: 'on-track' | 'at-risk' | 'behind'
}

export interface MonthlyArrEntry {
  month: string
  newArr: number
  expansionArr: number
  churnedArr: number
}
