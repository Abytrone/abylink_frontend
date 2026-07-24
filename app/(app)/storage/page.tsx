import { HardDrive, Server, Activity, Database } from "lucide-react";

export default function StoragePage() {
  const dummyNodes = [
    { id: "node_1", region: "US-East (Virginia)", status: "Healthy", synced: true },
    { id: "node_2", region: "EU-Central (Frankfurt)", status: "Healthy", synced: true },
    { id: "node_3", region: "AP-South (Mumbai)", status: "Syncing", synced: false },
  ];

  return (
    <div className="max-w-7xl mx-auto font-sans">
      <div className="mb-10">
        <h1 className="text-4xl font-extrabold text-white tracking-tight">Decentralized Storage</h1>
        <p className="text-zinc-400 mt-2">Monitor your IPFS and Livepeer network allocations.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 mb-12">
        <div className="glass-panel rounded-3xl p-8 relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-10 transition-opacity"><HardDrive className="h-32 w-32" /></div>
          <h2 className="text-lg font-bold text-white mb-6 flex items-center gap-2"><Database className="h-5 w-5 text-primary" /> Storage Quota</h2>
          <div className="mb-2 flex justify-between text-sm font-bold">
            <span className="text-white">45.2 GB Used</span>
            <span className="text-zinc-500">100 GB Total</span>
          </div>
          <div className="h-3 w-full bg-zinc-900 rounded-full overflow-hidden mb-6 ring-1 ring-zinc-800">
            <div className="h-full bg-gradient-to-r from-primary/50 to-primary w-[45.2%] rounded-full relative">
               <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay" />
            </div>
          </div>
          <p className="text-xs text-zinc-400 font-medium">Your data is currently pinned across {dummyNodes.length} decentralized nodes.</p>
        </div>

        <div className="glass-panel rounded-3xl p-8 relative overflow-hidden group">
           <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-10 transition-opacity"><Activity className="h-32 w-32" /></div>
           <h2 className="text-lg font-bold text-white mb-6 flex items-center gap-2"><Activity className="h-5 w-5 text-secondary" /> Bandwidth Usage</h2>
           <div className="flex items-baseline gap-2 mb-2">
             <span className="text-4xl font-extrabold text-white">128</span>
             <span className="text-zinc-500 font-bold uppercase tracking-wider">GB / Month</span>
           </div>
           <p className="text-xs text-zinc-400 mt-6">Bandwidth is automatically scaled by the Livepeer network based on viewer demand.</p>
        </div>
      </div>

      <h3 className="text-xl font-bold text-white mb-6">Active Pinning Nodes</h3>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {dummyNodes.map((node) => (
          <div key={node.id} className="glass-panel rounded-2xl p-6 flex flex-col justify-between hover:border-primary/30 transition-colors">
            <div className="flex items-center justify-between mb-4">
              <Server className={`h-6 w-6 ${node.synced ? 'text-zinc-300' : 'text-zinc-500 animate-pulse'}`} />
              <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider ${node.synced ? 'bg-green-500/10 text-green-400 ring-1 ring-green-500/20' : 'bg-yellow-500/10 text-yellow-400 ring-1 ring-yellow-500/20'}`}>
                <span className={`h-1.5 w-1.5 rounded-full animate-pulse ${node.synced ? 'bg-green-500' : 'bg-yellow-500'}`} />
                {node.status}
              </span>
            </div>
            <div>
              <p className="font-bold text-white">{node.region}</p>
              <p className="text-xs text-zinc-500 font-mono mt-1">Node ID: {node.id}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
