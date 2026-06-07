import { BarChart3, TrendingUp, Users, BookOpen } from 'lucide-react';
import { StatCard } from '@/components/dashboard/stat-card';
import { SimpleChart } from '@/components/dashboard/simple-chart';

export function AnalyticsPage() {
  const keyMetrics = [
    {
      icon: <BookOpen className="h-6 w-6 text-cyan-300" />,
      label: 'Total Checkouts',
      value: '8,924',
      trend: 24,
      trendLabel: 'increase this month',
      color: 'cyan' as const,
    },
    {
      icon: <Users className="h-6 w-6 text-blue-300" />,
      label: 'New Members',
      value: '234',
      trend: 15,
      trendLabel: 'since last month',
      color: 'blue' as const,
    },
    {
      icon: <TrendingUp className="h-6 w-6 text-purple-300" />,
      label: 'Collection Growth',
      value: '12.5%',
      trend: 8,
      trendLabel: 'annual growth rate',
      color: 'purple' as const,
    },
    {
      icon: <BarChart3 className="h-6 w-6 text-green-300" />,
      label: 'Avg. Loan Duration',
      value: '14 days',
      trend: -3,
      trendLabel: 'shorter than expected',
      color: 'green' as const,
    },
  ];

  const monthlyData = [
    { label: 'January', value: 120, percentage: 40 },
    { label: 'February', value: 145, percentage: 48 },
    { label: 'March', value: 168, percentage: 56 },
    { label: 'April', value: 195, percentage: 65 },
    { label: 'May', value: 224, percentage: 75 },
    { label: 'June', value: 248, percentage: 83 },
  ];

  const categoryData = [
    { label: 'Fiction', value: 2845, percentage: 28 },
    { label: 'Non-Fiction', value: 2156, percentage: 21 },
    { label: 'Reference', value: 1923, percentage: 19 },
    { label: 'Academic', value: 2234, percentage: 22 },
    { label: 'Digital', value: 1892, percentage: 19 },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold text-white">Analytics & Insights</h1>
        <p className="mt-2 text-slate-400">Real-time library performance metrics</p>
      </div>

      {/* Key Metrics */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {keyMetrics.map((metric, idx) => (
          <StatCard key={idx} {...metric} />
        ))}
      </div>

      {/* Charts */}
      <div className="grid gap-6 lg:grid-cols-2">
        <SimpleChart data={monthlyData} title="Monthly Checkouts Trend" />
        <SimpleChart data={categoryData} title="Collection by Category" />
      </div>

      {/* Performance Table */}
      <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-slate-900/50 to-slate-800/30 backdrop-blur-xl p-6">
        <h3 className="mb-6 text-lg font-bold text-white">Top Borrowed Books</h3>
        <div className="space-y-3">
          {[
            { title: 'The Art of Computer Programming', borrows: 248, color: 'from-cyan-500' },
            { title: 'Clean Code', borrows: 212, color: 'from-blue-500' },
            { title: 'Algorithms Unlocked', borrows: 189, color: 'from-purple-500' },
            { title: 'Introduction to AI', borrows: 176, color: 'from-emerald-500' },
            { title: 'Data Science Handbook', borrows: 164, color: 'from-orange-500' },
          ].map((book, idx) => (
            <div key={idx} className="flex items-center justify-between p-4 rounded-xl hover:bg-white/5 transition-all">
              <span className="text-sm text-slate-300 flex-1">{book.title}</span>
              <div className="flex items-center gap-3">
                <div className="text-right">
                  <p className="text-sm font-semibold text-white">{book.borrows}</p>
                  <p className="text-xs text-slate-500">checkouts</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
