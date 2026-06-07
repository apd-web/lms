import { Share2, Plus, Filter, AlertCircle } from 'lucide-react';

interface Loan {
  id: string;
  memberName: string;
  bookTitle: string;
  borrowDate: string;
  dueDate: string;
  status: 'active' | 'overdue' | 'returned';
}

export function CirculationPage() {
  const loans: Loan[] = [
    {
      id: '1',
      memberName: 'Sarah Johnson',
      bookTitle: 'Introduction to Computer Science',
      borrowDate: 'Jun 01, 2024',
      dueDate: 'Jun 15, 2024',
      status: 'active',
    },
    {
      id: '2',
      memberName: 'Michael Chen',
      bookTitle: 'Advanced Algorithms',
      borrowDate: 'May 28, 2024',
      dueDate: 'Jun 04, 2024',
      status: 'overdue',
    },
    {
      id: '3',
      memberName: 'Emma Wilson',
      bookTitle: 'Data Science Fundamentals',
      borrowDate: 'Jun 03, 2024',
      dueDate: 'Jun 17, 2024',
      status: 'active',
    },
    {
      id: '4',
      memberName: 'James Brown',
      bookTitle: 'Python Programming',
      borrowDate: 'May 25, 2024',
      dueDate: 'May 31, 2024',
      status: 'overdue',
    },
  ];

  const statusConfig = {
    active: { bg: 'bg-emerald-500/20', text: 'text-emerald-300', label: 'Active' },
    overdue: { bg: 'bg-red-500/20', text: 'text-red-300', label: 'Overdue' },
    returned: { bg: 'bg-slate-500/20', text: 'text-slate-300', label: 'Returned' },
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-4xl font-bold text-white">Circulation & Loans</h1>
          <p className="mt-2 text-slate-400">Track borrowing and return activities</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 font-semibold text-slate-300 transition-all hover:bg-white/10 flex items-center gap-2">
            <Filter className="h-5 w-5" />
            Filter
          </button>
          <button className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-500 px-6 py-3 font-semibold text-white shadow-lg shadow-cyan-500/30 transition-all hover:shadow-cyan-500/50">
            <Plus className="h-5 w-5" />
            New Loan
          </button>
        </div>
      </div>

      {/* Alerts */}
      <div className="rounded-2xl border border-red-500/30 bg-gradient-to-br from-red-500/10 to-transparent backdrop-blur-xl p-6 flex items-start gap-4">
        <AlertCircle className="h-6 w-6 text-red-400 flex-shrink-0 mt-1" />
        <div>
          <h3 className="font-semibold text-red-300 mb-1">2 Overdue Items</h3>
          <p className="text-sm text-red-300/70">Overdue notifications have been queued for processing</p>
        </div>
      </div>

      {/* Loans Table */}
      <div className="overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-slate-900/50 to-slate-800/30 backdrop-blur-xl shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/10 bg-gradient-to-r from-slate-900/50 to-transparent">
                <th className="px-6 py-4 text-left text-sm font-semibold text-slate-300">Member</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-slate-300">Book Title</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-slate-300">Borrow Date</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-slate-300">Due Date</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-slate-300">Status</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-slate-300">Action</th>
              </tr>
            </thead>
            <tbody>
              {loans.map((loan) => {
                const config = statusConfig[loan.status];
                return (
                  <tr
                    key={loan.id}
                    className="border-b border-white/5 transition-all hover:bg-white/5"
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-cyan-500/30 to-blue-500/20">
                          <Share2 className="h-5 w-5 text-cyan-300" />
                        </div>
                        <p className="font-semibold text-white">{loan.memberName}</p>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-300">{loan.bookTitle}</td>
                    <td className="px-6 py-4 text-sm text-slate-400">{loan.borrowDate}</td>
                    <td className="px-6 py-4 text-sm text-slate-400">{loan.dueDate}</td>
                    <td className="px-6 py-4">
                      <span className={`rounded-full px-3 py-1 text-xs font-semibold border ${config.bg} ${config.text} border-white/10`}>
                        {config.label}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <button className="text-sm font-semibold text-cyan-400 transition-all hover:text-cyan-300">
                        Mark Return
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
