import { Users, Plus, Search, Mail, Phone, MapPin } from 'lucide-react';

interface Member {
  id: string;
  name: string;
  email: string;
  phone: string;
  membershipType: string;
  joinDate: string;
  totalBorrows: number;
}

export function MembersPage() {
  const members: Member[] = [
    {
      id: '1',
      name: 'Sarah Johnson',
      email: 'sarah.j@university.edu',
      phone: '+1 (555) 234-5678',
      membershipType: 'Student',
      joinDate: 'Jan 15, 2024',
      totalBorrows: 12,
    },
    {
      id: '2',
      name: 'Dr. Michael Chen',
      email: 'm.chen@university.edu',
      phone: '+1 (555) 345-6789',
      membershipType: 'Faculty',
      joinDate: 'Mar 10, 2024',
      totalBorrows: 28,
    },
    {
      id: '3',
      name: 'Emma Wilson',
      email: 'emma.wilson@university.edu',
      phone: '+1 (555) 456-7890',
      membershipType: 'Student',
      joinDate: 'Feb 28, 2024',
      totalBorrows: 8,
    },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-4xl font-bold text-white">Member Directory</h1>
          <p className="mt-2 text-slate-400">Manage member profiles and access</p>
        </div>
        <button className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-500 px-6 py-3 font-semibold text-white shadow-lg shadow-cyan-500/30 transition-all hover:shadow-cyan-500/50">
          <Plus className="h-5 w-5" />
          Add Member
        </button>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-4 top-3.5 h-5 w-5 text-slate-500" />
        <input
          placeholder="Search members..."
          className="w-full rounded-xl border border-white/10 bg-white/5 pl-12 pr-4 py-3 text-white placeholder-slate-500 backdrop-blur-sm focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/20"
        />
      </div>

      {/* Members Table */}
      <div className="overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-slate-900/50 to-slate-800/30 backdrop-blur-xl shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/10 bg-gradient-to-r from-slate-900/50 to-transparent">
                <th className="px-6 py-4 text-left text-sm font-semibold text-slate-300">Member</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-slate-300">Contact</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-slate-300">Type</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-slate-300">Joined</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-slate-300">Borrows</th>
              </tr>
            </thead>
            <tbody>
              {members.map((member) => (
                <tr
                  key={member.id}
                  className="border-b border-white/5 transition-all hover:bg-white/5"
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-cyan-500/30 to-blue-500/20">
                        <Users className="h-5 w-5 text-cyan-300" />
                      </div>
                      <div>
                        <p className="font-semibold text-white">{member.name}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 text-sm text-slate-300">
                        <Mail className="h-4 w-4 text-slate-500" />
                        {member.email}
                      </div>
                      <div className="flex items-center gap-2 text-sm text-slate-400">
                        <Phone className="h-4 w-4 text-slate-600" />
                        {member.phone}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      member.membershipType === 'Student'
                        ? 'bg-blue-500/20 text-blue-300 border border-blue-400/30'
                        : 'bg-purple-500/20 text-purple-300 border border-purple-400/30'
                    }`}>
                      {member.membershipType}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-400">{member.joinDate}</td>
                  <td className="px-6 py-4">
                    <div className="inline-flex items-center gap-2 rounded-lg bg-cyan-500/10 px-3 py-1">
                      <span className="text-sm font-semibold text-cyan-300">{member.totalBorrows}</span>
                    </div>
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
