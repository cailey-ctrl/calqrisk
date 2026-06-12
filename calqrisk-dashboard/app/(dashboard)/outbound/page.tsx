import { Mail, Plug } from 'lucide-react'

export default function OutboundPage() {
  return (
    <div className="px-8 py-8">
      <div className="mb-8">
        <h1 className="text-white text-2xl font-bold">Outbound</h1>
        <p className="text-[#8B95A8] text-sm mt-1">Clay enrichment and Instantly campaign metrics</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        {['Contacts Reached', 'Open Rate', 'Reply Rate', 'Meetings Booked'].map((label) => (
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
        <h2 className="text-white font-semibold mb-2">Instantly and Clay connections required</h2>
        <p className="text-[#8B95A8] text-sm max-w-sm">
          Connect Instantly to pull sequence performance — open rates, reply rates, and meeting conversion per campaign.
          Clay integration surfaces account enrichment coverage across the 95 target accounts.
        </p>
        <div className="mt-5 flex flex-col gap-2">
          <div className="bg-[#0B1120] border border-[#242E45] rounded-lg px-4 py-2.5 font-mono text-xs text-violet-300">
            INSTANTLY_API_KEY=your_key_here
          </div>
          <div className="bg-[#0B1120] border border-[#242E45] rounded-lg px-4 py-2.5 font-mono text-xs text-violet-300">
            CLAY_API_KEY=your_key_here
          </div>
        </div>
      </div>
    </div>
  )
}
