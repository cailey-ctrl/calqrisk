import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatCurrency(amount: number, currency = 'EUR'): string {
  const symbol = currency === 'EUR' ? '€' : currency === 'GBP' ? '£' : '$'
  if (amount >= 1000000) return `${symbol}${(amount / 1000000).toFixed(2)}m`
  if (amount >= 1000) return `${symbol}${(amount / 1000).toFixed(0)}k`
  return `${symbol}${amount}`
}

export function formatPercent(value: number, total: number): string {
  return `${Math.round((value / total) * 100)}%`
}
