import { TrendingUp } from 'lucide-react';

interface ChartBarProps {
  label: string;
  value: number;
  percentage: number;
  color?: string;
}

export function SimpleChart({ data, title }: { data: ChartBarProps[]; title: string }) {
  const maxValue = Math.max(...data.map(d => d.value));

  return (
    <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-slate-900/50 to-slate-800/30 backdrop-blur-xl p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-bold text-white">{title}</h3>
        <TrendingUp className="h-5 w-5 text-cyan-400" />
      </div>

      <div className="space-y-4">
        {data.map((item, idx) => (
          <div key={idx}>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-slate-300">{item.label}</span>
              <span className="text-sm font-semibold text-cyan-300">{item.value}</span>
            </div>
            <div className="h-2 rounded-full bg-slate-700/50 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 transition-all duration-500"
                style={{ width: `${(item.value / maxValue) * 100}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
