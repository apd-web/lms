import { ArrowUpRight, ArrowDownLeft } from 'lucide-react';

interface StatCardProps {
  icon: React.ReactNode;
  label: string;
  value: string | number;
  trend?: number;
  trendLabel?: string;
  color?: 'cyan' | 'blue' | 'purple' | 'green';
}

const colorClasses = {
  cyan: 'from-cyan-500/20 to-blue-500/10 border-cyan-500/30 text-cyan-300',
  blue: 'from-blue-500/20 to-purple-500/10 border-blue-500/30 text-blue-300',
  purple: 'from-purple-500/20 to-pink-500/10 border-purple-500/30 text-purple-300',
  green: 'from-emerald-500/20 to-green-500/10 border-emerald-500/30 text-emerald-300',
};

export function StatCard({ icon, label, value, trend, trendLabel, color = 'cyan' }: StatCardProps) {
  const isTrendPositive = trend && trend > 0;

  return (
    <div
      className={`group relative rounded-2xl border bg-gradient-to-br ${colorClasses[color]} p-6 backdrop-blur-xl transition-all hover:shadow-lg hover:shadow-${color}-500/20 hover:border-${color}-400/60 cursor-pointer overflow-hidden`}
    >
      {/* Animated gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl" />

      <div className="relative">
        {/* Icon */}
        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 backdrop-blur-md group-hover:bg-white/20 transition-all">
          {icon}
        </div>

        {/* Label */}
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">{label}</p>

        {/* Value */}
        <div className="flex items-baseline gap-3">
          <p className="text-3xl font-bold text-white">{value}</p>
          {trend !== undefined && (
            <div className={`flex items-center gap-1 text-xs font-semibold ${isTrendPositive ? 'text-emerald-400' : 'text-red-400'}`}>
              {isTrendPositive ? <ArrowUpRight className="h-4 w-4" /> : <ArrowDownLeft className="h-4 w-4" />}
              {Math.abs(trend)}%
            </div>
          )}
        </div>

        {/* Trend Label */}
        {trendLabel && <p className="mt-2 text-xs text-slate-500">{trendLabel}</p>}
      </div>
    </div>
  );
}
