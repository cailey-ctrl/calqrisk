'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { cn } from '@/lib/utils'
import {
  LayoutDashboard,
  TrendingUp,
  Mail,
  Globe,
  Megaphone,
  RefreshCw,
  LogOut,
  Activity,
} from 'lucide-react'
import { useState } from 'react'

const navItems = [
  { href: '/overview', label: 'Overview', icon: LayoutDashboard },
  { href: '/hubspot', label: 'HubSpot', icon: TrendingUp },
  { href: '/outbound', label: 'Outbound', icon: Mail },
  { href: '/web', label: 'Web & Content', icon: Globe },
  { href: '/brand', label: 'Brand', icon: Megaphone },
]

export function Sidebar() {
  const pathname = usePathname()
  const router = useRouter()
  const [syncing, setSyncing] = useState(false)

  const handleSync = async () => {
    setSyncing(true)
    await new Promise((r) => setTimeout(r, 1500))
    setSyncing(false)
  }

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' })
    router.push('/login')
    router.refresh()
  }

  return (
    <aside className="w-56 shrink-0 bg-[#0B1120] border-r border-[#242E45] flex flex-col h-screen sticky top-0">
      {/* Logo */}
      <div className="px-5 py-6 border-b border-[#242E45]">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-lg bg-violet-600 flex items-center justify-center">
            <Activity className="w-4 h-4 text-white" />
          </div>
          <div>
            <p className="text-white font-bold text-sm tracking-tight">calQrisk</p>
            <p className="text-[#8B95A8] text-xs">Growth Dashboard</p>
          </div>
        </div>
      </div>

      {/* Sprint indicator */}
      <div className="px-5 py-3 border-b border-[#242E45]">
        <p className="text-[#8B95A8] text-xs">90-day sprint</p>
        <p className="text-violet-300 text-xs font-medium mt-0.5">Jun – Sep 2026</p>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-1">
        {navItems.map(({ href, label, icon: Icon }) => {
          const isActive = pathname === href
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors',
                isActive
                  ? 'bg-violet-600/20 text-violet-300 border border-violet-600/30'
                  : 'text-[#8B95A8] hover:text-white hover:bg-[#141C2E]'
              )}
            >
              <Icon className={cn('w-4 h-4 shrink-0', isActive ? 'text-violet-400' : '')} />
              {label}
            </Link>
          )
        })}
      </nav>

      {/* Footer actions */}
      <div className="px-3 py-4 border-t border-[#242E45] space-y-1">
        <button
          onClick={handleSync}
          disabled={syncing}
          className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-[#8B95A8] hover:text-white hover:bg-[#141C2E] transition-colors w-full disabled:opacity-50"
        >
          <RefreshCw className={cn('w-4 h-4 shrink-0', syncing && 'animate-spin')} />
          {syncing ? 'Syncing...' : 'Sync data'}
        </button>
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-[#8B95A8] hover:text-red-400 hover:bg-red-400/5 transition-colors w-full"
        >
          <LogOut className="w-4 h-4 shrink-0" />
          Sign out
        </button>
        <div className="px-3 pt-2">
          <p className="text-[#4B5568] text-xs">Last synced: mock data</p>
        </div>
      </div>
    </aside>
  )
}
