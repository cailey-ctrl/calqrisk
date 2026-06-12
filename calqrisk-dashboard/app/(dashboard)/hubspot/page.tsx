import { TrendingUp, Plug } from 'lucide-react'

export default function HubSpotPage() {
  return (
    <div className="px-8 py-8">
      <div className="mb-8">
        <h1 className="text-white text-2xl font-bold">HubSpot</h1>
        <p className="text-[#8B95A8] text-sm mt-1">Pipeline, deal velocity, and account retention</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {['Pipeline Value', 'Deals in Progress', 'Avg. Close Time'].map((label, i) => (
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
        <h2 className="text-white font-semibold mb-2">HubSpot connection required</h2>
        <p className="text-[#8B95A8] text-sm max-w-sm">
          Connect your HubSpot account to populate pipeline data, deal stage tracking, and account retention metrics.
          Add your API key to the environment configuration to activate this view.
        </p>
        <div className="mt-5 bg-[#0B1120] border border-[#242E45] rounded-lg px-4 py-2.5 font-mono text-xs text-violet-300">
          HUBSPOT_API_KEY=your_key_here
        </div>
      </div>
    </div>
  )
}
