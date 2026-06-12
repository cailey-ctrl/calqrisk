import type { ArrData, LeadsData, FunnelStage, ChurnRiskClient, SprintMetric, MonthlyArrEntry } from './types'

export const arrData: ArrData = {
  current: 247000,
  minimum: 395000,
  stretch: 665000,
  updatedAt: '2026-06-12',
}

export const leadsData: LeadsData = {
  current: 12,
  target: 40,
  monthlyRun: 4,
  updatedAt: '2026-06-12',
}

export const accountFunnelData: FunnelStage[] = [
  { stage: 'Target Accounts', count: 95, color: '#5B21B6' },
  { stage: 'Engaged', count: 42, color: '#6D28D9' },
  { stage: 'Demo Booked', count: 14, color: '#7C3AED' },
  { stage: 'Closed-Won', count: 4, color: '#10B981' },
]

export const churnRiskClients: ChurnRiskClient[] = [
  {
    id: '1',
    name: 'Meridian Assurance Group',
    sector: 'Insurance',
    tenure: 'Month 13',
    tenureMonths: 13,
    currentArr: 38500,
    riskWindow: '12-15',
    lastContact: '2026-05-14',
    requiredAction: 'Executive business review — schedule for June',
    urgency: 'high',
  },
  {
    id: '2',
    name: 'Connacht Credit Union',
    sector: 'Financial Services',
    tenure: 'Month 14',
    tenureMonths: 14,
    currentArr: 22000,
    riskWindow: '12-15',
    lastContact: '2026-04-28',
    requiredAction: 'Feature adoption call — risk register usage below baseline',
    urgency: 'high',
  },
  {
    id: '3',
    name: 'Greystone Property Holdings',
    sector: 'Real Estate',
    tenure: 'Month 12',
    tenureMonths: 12,
    currentArr: 17500,
    riskWindow: '12-15',
    lastContact: '2026-06-01',
    requiredAction: 'Renewal conversation — contract expires in 60 days',
    urgency: 'high',
  },
  {
    id: '4',
    name: 'Vantage Infrastructure Partners',
    sector: 'Infrastructure',
    tenure: 'Month 22',
    tenureMonths: 22,
    currentArr: 54000,
    riskWindow: '18-30',
    lastContact: '2026-03-18',
    requiredAction: 'Expansion discovery — no growth since onboarding',
    urgency: 'medium',
  },
  {
    id: '5',
    name: 'Caledonian Risk Services',
    sector: 'Professional Services',
    tenure: 'Month 19',
    tenureMonths: 19,
    currentArr: 29000,
    riskWindow: '18-30',
    lastContact: '2026-05-02',
    requiredAction: 'NPS survey response outstanding — escalate to account manager',
    urgency: 'medium',
  },
  {
    id: '6',
    name: 'Ardmore Pharma Ltd',
    sector: 'Pharmaceutical',
    tenure: 'Month 25',
    tenureMonths: 25,
    currentArr: 41000,
    riskWindow: '18-30',
    lastContact: '2026-04-11',
    requiredAction: 'Platform health check — usage data shows decline since Q1',
    urgency: 'medium',
  },
]

export const sprintMetrics: SprintMetric[] = [
  {
    label: 'Demos This Month',
    value: '11',
    target: '20',
    unit: '',
    trend: 'up',
    trendValue: '+3 vs last month',
    status: 'at-risk',
  },
  {
    label: 'Website Sessions',
    value: '1,120',
    target: '1,500',
    unit: '',
    trend: 'up',
    trendValue: '+180 vs last week',
    status: 'at-risk',
  },
  {
    label: 'Outbound Reply Rate',
    value: '2.1',
    target: '2.5',
    unit: '%',
    trend: 'flat',
    trendValue: 'Stable — 847 contacts reached',
    status: 'at-risk',
  },
  {
    label: 'LinkedIn Paid CPL',
    value: '£145',
    target: '£160',
    unit: '',
    trend: 'down',
    trendValue: '£12 below target',
    status: 'on-track',
  },
]

export const monthlyArrData: MonthlyArrEntry[] = [
  { month: 'Jan', newArr: 28000, expansionArr: 4000, churnedArr: -6000 },
  { month: 'Feb', newArr: 34000, expansionArr: 3500, churnedArr: -4500 },
  { month: 'Mar', newArr: 41000, expansionArr: 6000, churnedArr: -8000 },
  { month: 'Apr', newArr: 52000, expansionArr: 7500, churnedArr: -5000 },
  { month: 'May', newArr: 58000, expansionArr: 5000, churnedArr: -7000 },
  { month: 'Jun', newArr: 34000, expansionArr: 3000, churnedArr: -3500 },
]

export const SPRINT_END_DATE = '2026-09-09'
export const SPRINT_START_DATE = '2026-06-12'
