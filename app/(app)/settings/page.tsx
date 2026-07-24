import { Save, Key } from "lucide-react";

export default function SettingsPage() {
  return (
    <div className="max-w-4xl mx-auto font-sans">
      <div className="mb-10">
        <h1 className="text-4xl font-extrabold text-white tracking-tight">Settings</h1>
        <p className="text-zinc-400 mt-2">Manage your platform preferences and API access.</p>
      </div>

      <div className="space-y-8">
        {/* Profile Settings */}
        <div className="glass-panel rounded-3xl p-8">
          <h2 className="text-xl font-bold text-white mb-6">Profile Settings</h2>
          <form className="space-y-6">
            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <label className="block text-sm font-semibold text-zinc-300 mb-2">Display Name</label>
                <input 
                  type="text" 
                  defaultValue="Web3 Creator" 
                  className="block w-full rounded-xl border border-zinc-800 bg-black/50 px-4 py-3 text-white placeholder-zinc-700 focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none transition-all shadow-inner"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-zinc-300 mb-2">Username</label>
                <input 
                  type="text" 
                  defaultValue="@web3creator" 
                  className="block w-full rounded-xl border border-zinc-800 bg-black/50 px-4 py-3 text-white placeholder-zinc-700 focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none transition-all shadow-inner"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-semibold text-zinc-300 mb-2">Bio</label>
              <textarea 
                rows={3} 
                defaultValue="Building the decentralized future of video streaming." 
                className="block w-full rounded-xl border border-zinc-800 bg-black/50 px-4 py-3 text-white placeholder-zinc-700 focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none transition-all shadow-inner"
              />
            </div>
            <div className="flex justify-end pt-4 border-t border-zinc-800/50">
               <button type="button" className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-2.5 text-sm font-bold text-white transition-all hover:bg-primary-hover hover:shadow-[0_0_20px_rgba(164,25,61,0.5)]">
                 <Save className="h-4 w-4" /> Save Changes
               </button>
            </div>
          </form>
        </div>

        {/* API Settings */}
        <div className="glass-panel rounded-3xl p-8">
          <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2"><Key className="h-5 w-5 text-secondary" /> API Keys</h2>
          <div className="bg-black/50 p-6 rounded-2xl border border-zinc-800/80 shadow-inner flex flex-col sm:flex-row sm:items-center justify-between gap-4">
             <div>
               <p className="font-bold text-white">Default Production Key</p>
               <p className="text-xs text-zinc-500 font-mono mt-1">sk_live_*************************</p>
             </div>
             <button className="rounded-xl border border-zinc-800 bg-zinc-900 px-4 py-2 text-sm font-medium text-white transition-all hover:bg-zinc-800">
               Reveal Key
             </button>
          </div>
        </div>
      </div>
    </div>
  );
}
