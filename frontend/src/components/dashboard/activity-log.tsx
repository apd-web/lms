import { CheckCircle2, Clock, AlertCircle } from 'lucide-react';

interface ActivityItem {
  id: string;
  title: string;
  description: string;
  status: 'success' | 'pending' | 'alert';
  timestamp: string;
}

export function ActivityLog({ activities }: { activities: ActivityItem[] }) {
  const statusConfig = {
    success: { icon: CheckCircle2, color: 'text-emerald-400', bg: 'bg-emerald-500/10' },
    pending: { icon: Clock, color: 'text-cyan-400', bg: 'bg-cyan-500/10' },
    alert: { icon: AlertCircle, color: 'text-red-400', bg: 'bg-red-500/10' },
  };

  return (
    <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-slate-900/50 to-slate-800/30 backdrop-blur-xl p-6">
      <h3 className="mb-6 text-lg font-bold text-white">Recent Activity</h3>

      <div className="space-y-4">
        {activities.map((activity) => {
          const config = statusConfig[activity.status];
          const Icon = config.icon;

          return (
            <div key={activity.id} className="flex items-start gap-4 p-4 rounded-xl hover:bg-white/5 transition-all">
              <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${config.bg}`}>
                <Icon className={`h-5 w-5 ${config.color}`} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-white truncate">{activity.title}</p>
                <p className="text-xs text-slate-400 mt-1">{activity.description}</p>
              </div>
              <span className="text-xs text-slate-500 whitespace-nowrap">{activity.timestamp}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
