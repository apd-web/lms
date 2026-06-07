import { BookOpen, Users, Share2, Package } from 'lucide-react';
import { StatCard } from '@/components/dashboard/stat-card';
import { SimpleChart } from '@/components/dashboard/simple-chart';
import { ActivityLog } from '@/components/dashboard/activity-log';

export function DashboardPage() {
  const stats = [
    {
      icon: <BookOpen className="h-6 w-6 text-cyan-300" />,
      label: 'Total Books',
      value: '12,450',
      trend: 12,
      trendLabel: 'vs last month',
      color: 'cyan' as const,
    },
    {
      icon: <Users className="h-6 w-6 text-blue-300" />,
      label: 'Active Members',
      value: '3,200',
      trend: 8,
      trendLabel: 'new this week',
      color: 'blue' as const,
    },
    {
      icon: <Share2 className="h-6 w-6 text-purple-300" />,
      label: 'Current Loans',
      value: '450',
      trend: -5,
      trendLabel: 'vs last week',
      color: 'purple' as const,
    },
    {
      icon: <Package className="h-6 w-6 text-green-300" />,
      label: 'Overdue Items',
      value: '28',
      trend: 2,
      trendLabel: 'requires attention',
      color: 'green' as const,
    },
  ];

  const chartData = [
    { label: 'Circulation', value: 245, percentage: 82 },
    { label: 'New Acquisitions', value: 156, percentage: 52 },
    { label: 'Member Registrations', value: 89, percentage: 30 },
    { label: 'System Audits', value: 34, percentage: 11 },
  ];

  const activities = [
    {
      id: '1',
      title: 'Member Registration Complete',
      description: 'New member Sarah Johnson registered successfully',
      status: 'success' as const,
      timestamp: '2 hours ago',
    },
    {
      id: '2',
      title: 'Overdue Notification Sent',
      description: '15 members notified about overdue items',
      status: 'pending' as const,
      timestamp: '4 hours ago',
    },
    {
      id: '3',
      title: 'Book Return Processing',
      description: '42 items processed and shelved',
      status: 'success' as const,
      timestamp: '6 hours ago',
    },
    {
      id: '4',
      title: 'System Maintenance Alert',
      description: 'Database backup completed with warnings',
      status: 'alert' as const,
      timestamp: '8 hours ago',
    },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold text-white">Dashboard</h1>
        <p className="mt-2 text-slate-400">Welcome back! Here's what's happening today.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, idx) => (
          <StatCard key={idx} {...stat} />
        ))}
      </div>

      {/* Charts and Activity */}
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <SimpleChart data={chartData} title="Library Activity" />
        </div>
        <div>
          <ActivityLog activities={activities} />
        </div>
      </div>
    </div>
  );
}
