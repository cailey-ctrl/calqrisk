import { Globe, Plug } from 'lucide-react'

export default function WebPage() {
  return (
    <div className="px-8 py-8">
      <div className="mb-8">
        <h1 className="text-white text-2xl font-bold">Web & Content</h1>
        <p className="text-[#8B95A8] text-sm mt-1">GA4 traffic, content performance, and conversion data</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        {['Sessions', 'Demo Requests', 'Content Conversions', 'Organic Traffic'].map((label) => (
          <div key={label} className="bg-[#141C2E] border border-[#242E45] rounded-xl p-6">
            <p className="text-[#8B95A8] text-xs uppercase tracking-wider mb-3">{label}</p>
            <div className="h-8 bg-[#242E45] rounded-md animate-pulse" />
          </div>
        ))}
      </div>

      <div className="bg-[#141C2E] border border-[#242E45] rounded-xl p-8 flex flex-col items-center justify-center text-center min-h-64">
        <div className="w-12 h-12 rounded-xl bg-violet-600/20 border border-violet-600/30 flex items-center justify-center mb-4">
          <Plug className="w-6 h-6 text-violet-400" />
        </div>
        <h2 className="text-white font-semibold mb-2">GA4 connection required</h2>
        <p className="text-[#8B95A8] text-sm max-w-sm">
          Connect Google Analytics 4 to track session volume, content-driven conversions, and the path from first visit to demo request.
          Google Search Console can be added separately for organic keyword performance.
        </p>
        <div className="mt-5 flex flex-col gap-2">
          <div className="bg-[#0B1120] border border-[#242E45] rounded-lg px-4 py-2.5 font-mono text-xs text-violet-300">
            GA4_PROPERTY_ID=your_property_id
          </div>
          <div className="bg-[#0B1120] border border-[#242E45] rounded-lg px-4 py-2.5 font-mono text-xs text-violet-300">
            GA4_SERVICE_ACCOUNT_KEY=your_service_account_json
          </div>
        </div>
      </div>
    </div>
  )
}
