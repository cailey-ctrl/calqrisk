import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'calQrisk Growth Dashboard',
  description: '90-day growth sprint tracking for calQrisk — pipeline, outbound, web, and brand performance.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-full">{children}</body>
    </html>
  )
}
