import { Settings as SettingsIcon, Bell, Lock, Database, Shield } from 'lucide-react';

export function SettingsPage() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold text-white">Settings</h1>
        <p className="mt-2 text-slate-400">Manage institution and system preferences</p>
      </div>

      {/* Settings Sections */}
      <div className="space-y-6">
        {/* Institution Settings */}
        <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-slate-900/50 to-slate-800/30 backdrop-blur-xl p-6">
          <div className="mb-6 flex items-center gap-3">
            <SettingsIcon className="h-6 w-6 text-cyan-400" />
            <h2 className="text-xl font-bold text-white">Institution Settings</h2>
          </div>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Institution Name</label>
              <input
                type="text"
                placeholder="Enter institution name"
                className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-slate-500 backdrop-blur-sm focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/20"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Institution Type</label>
              <select className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white backdrop-blur-sm focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/20">
                <option>University</option>
                <option>Public Library</option>
                <option>School</option>
                <option>Corporate</option>
              </select>
            </div>
            <button className="rounded-xl bg-gradient-to-r from-cyan-500 to-blue-500 px-6 py-3 font-semibold text-white transition-all hover:shadow-lg hover:shadow-cyan-500/30">
              Save Changes
            </button>
          </div>
        </div>

        {/* Notification Settings */}
        <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-slate-900/50 to-slate-800/30 backdrop-blur-xl p-6">
          <div className="mb-6 flex items-center gap-3">
            <Bell className="h-6 w-6 text-blue-400" />
            <h2 className="text-xl font-bold text-white">Notifications</h2>
          </div>
          <div className="space-y-3">
            {[
              { label: 'Overdue Notifications', desc: 'Notify members about overdue items' },
              { label: 'System Alerts', desc: 'Critical system maintenance and alerts' },
              { label: 'Weekly Reports', desc: 'Send weekly library activity reports' },
            ].map((item, idx) => (
              <div key={idx} className="flex items-center justify-between p-4 rounded-xl border border-white/5 hover:bg-white/5 transition-all">
                <div>
                  <p className="font-medium text-white">{item.label}</p>
                  <p className="text-sm text-slate-400">{item.desc}</p>
                </div>
                <label className="relative inline-flex cursor-pointer">
                  <input type="checkbox" defaultChecked className="sr-only peer" />
                  <div className="h-6 w-11 rounded-full bg-slate-700 peer-checked:bg-cyan-500" />
                </label>
              </div>
            ))}
          </div>
        </div>

        {/* Security Settings */}
        <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-slate-900/50 to-slate-800/30 backdrop-blur-xl p-6">
          <div className="mb-6 flex items-center gap-3">
            <Shield className="h-6 w-6 text-purple-400" />
            <h2 className="text-xl font-bold text-white">Security</h2>
          </div>
          <div className="space-y-3">
            <button className="w-full rounded-xl border border-white/10 bg-white/5 px-6 py-3 font-semibold text-white transition-all hover:bg-white/10 flex items-center gap-2">
              <Lock className="h-5 w-5" />
              Change Password
            </button>
            <button className="w-full rounded-xl border border-white/10 bg-white/5 px-6 py-3 font-semibold text-white transition-all hover:bg-white/10 flex items-center gap-2">
              <Shield className="h-5 w-5" />
              Enable Two-Factor Authentication
            </button>
          </div>
        </div>

        {/* Data Management */}
        <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-slate-900/50 to-slate-800/30 backdrop-blur-xl p-6">
          <div className="mb-6 flex items-center gap-3">
            <Database className="h-6 w-6 text-green-400" />
            <h2 className="text-xl font-bold text-white">Data Management</h2>
          </div>
          <div className="space-y-3">
            <button className="w-full rounded-xl border border-white/10 bg-white/5 px-6 py-3 font-semibold text-white transition-all hover:bg-white/10">
              Export Library Data
            </button>
            <button className="w-full rounded-xl border border-red-500/30 bg-red-500/10 px-6 py-3 font-semibold text-red-400 transition-all hover:bg-red-500/20">
              Delete All Data
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
