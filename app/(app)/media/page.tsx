import { Filter, MoreHorizontal, Play } from "lucide-react";

export default function MediaPage() {
  const dummyMedia = [
    { id: 1, title: "Cyberpunk City B-Roll", views: "14.2k", earnings: "$142.50", date: "Oct 24, 2026", status: "Active" },
    { id: 2, title: "Decentralized Nodes Explain", views: "8.4k", earnings: "$84.00", date: "Oct 20, 2026", status: "Active" },
    { id: 3, title: "Livepeer Architecture", views: "3.1k", earnings: "$31.20", date: "Oct 15, 2026", status: "Processing" },
    { id: 4, title: "Tokenomics Animation", views: "1.2k", earnings: "$12.00", date: "Oct 10, 2026", status: "Active" }
  ];

  return (
    <div className="max-w-7xl mx-auto font-sans">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
        <div>
          <h1 className="text-4xl font-extrabold text-white tracking-tight">My Media</h1>
          <p className="text-zinc-400 mt-2">Manage your uploaded content and analytics.</p>
        </div>
        <button className="flex items-center gap-2 rounded-xl bg-zinc-900 border border-zinc-800 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800 transition-colors">
          <Filter className="h-4 w-4" /> Filter
        </button>
      </div>

      <div className="glass-panel rounded-[2rem] overflow-hidden border border-zinc-800/50">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-zinc-400">
            <thead className="bg-zinc-950/50 text-xs uppercase font-semibold text-zinc-500 border-b border-zinc-800/50">
              <tr>
                <th className="px-6 py-4">Content</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Views</th>
                <th className="px-6 py-4">Earnings</th>
                <th className="px-6 py-4">Date</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/50">
              {dummyMedia.map((media) => (
                <tr key={media.id} className="hover:bg-zinc-900/30 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-4">
                      <div className="h-12 w-16 bg-zinc-800 rounded-lg overflow-hidden relative group shrink-0">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={`https://picsum.photos/seed/${media.id * 10}/200/120`} alt="" className="w-full h-full object-cover opacity-60" />
                        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 bg-black/40 transition-opacity">
                          <Play className="h-4 w-4 text-white fill-current" />
                        </div>
                      </div>
                      <span className="font-bold text-zinc-100 truncate max-w-[200px] sm:max-w-xs">{media.title}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider ${media.status === 'Active' ? 'bg-green-500/10 text-green-400 ring-1 ring-green-500/20' : 'bg-yellow-500/10 text-yellow-400 ring-1 ring-yellow-500/20'}`}>
                      <span className={`h-1.5 w-1.5 rounded-full animate-pulse ${media.status === 'Active' ? 'bg-green-500' : 'bg-yellow-500'}`} />
                      {media.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 font-mono text-zinc-300">{media.views}</td>
                  <td className="px-6 py-4 font-mono text-primary font-medium">{media.earnings}</td>
                  <td className="px-6 py-4 text-zinc-500 whitespace-nowrap">{media.date}</td>
                  <td className="px-6 py-4 text-right">
                    <button className="text-zinc-500 hover:text-white transition-colors">
                      <MoreHorizontal className="h-5 w-5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
