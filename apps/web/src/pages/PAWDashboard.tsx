import React from 'react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, Cell
} from 'recharts';
import { 
  ShieldAlert, 
  Monitor, 
  Key, 
  ShieldCheck, 
  Terminal,
  Activity,
  Lock,
  AlertTriangle,
  Clock,
  UserCheck
} from 'lucide-react';

const riskData = [
  { day: 'Mon', score: 45, sessions: 12 },
  { day: 'Tue', score: 52, sessions: 15 },
  { day: 'Wed', score: 38, sessions: 10 },
  { day: 'Thu', score: 65, sessions: 18 },
  { day: 'Fri', score: 48, sessions: 14 },
  { day: 'Sat', score: 22, sessions: 4 },
  { day: 'Sun', score: 18, sessions: 3 },
];

const KPI_CARDS = [
  { title: 'Active Sessions', value: '4', trend: 'Secure Tunnel', color: 'orange', icon: Monitor },
  { title: 'Access Requests', value: '12', trend: '7 Pending', color: 'blue', icon: Key },
  { title: 'Avg Session Risk', value: '42/100', trend: 'Low Complexity', color: 'emerald', icon: Activity },
  { title: 'Policy Violations', value: '0', trend: 'Goal: 0', color: 'emerald', icon: ShieldAlert },
];

const PAWDashboard = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Privileged Access Intelligence</h1>
          <p className="text-slate-400">Strategic oversight of hardened administrative environments and JIT elevations.</p>
        </div>
        <div className="flex gap-2">
          <button className="bg-slate-800 hover:bg-slate-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-all">
            Export Security Audit
          </button>
          <button className="bg-orange-600 hover:bg-orange-500 text-white px-4 py-2 rounded-lg text-sm font-medium transition-all">
            Request PAW Session
          </button>
        </div>
      </div>

      {/* KPI Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {KPI_CARDS.map((card) => (
          <div key={card.title} className="bg-slate-900 border border-slate-800 p-6 rounded-2xl relative group hover:border-slate-700 transition-all">
            <div className="flex justify-between items-start">
              <div className={`p-2 bg-${card.color}-600/10 rounded-lg`}>
                <card.icon className={`w-6 h-6 text-${card.color}-400`} />
              </div>
              <div className={`text-xs font-medium text-slate-400`}>
                {card.trend}
              </div>
            </div>
            <div className="mt-4">
              <p className="text-sm text-slate-500 font-medium">{card.title}</p>
              <p className="text-3xl font-bold text-white mt-1">{card.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Risk Trend */}
        <div className="lg:col-span-2 bg-slate-900 border border-slate-800 p-6 rounded-2xl">
          <h3 className="text-lg font-bold text-white mb-6">Privileged Access Risk Trajectory</h3>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={riskData}>
                <defs>
                  <linearGradient id="colorRisk" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f97316" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#f97316" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                <XAxis dataKey="day" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '8px' }}
                />
                <Area type="monotone" dataKey="score" stroke="#f97316" fill="url(#colorRisk)" name="Risk Score" />
                <Area type="monotone" dataKey="sessions" stroke="#3b82f6" fill="transparent" strokeDasharray="5 5" name="Total Sessions" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Elevation Requests */}
        <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl flex flex-col">
          <h3 className="text-lg font-bold text-white mb-6">JIT Elevation Requests</h3>
          <div className="flex-1 space-y-4">
            {[
              { user: 'arch-01', role: 'Global-Admin', time: '12m ago', risk: 'HIGH' },
              { user: 'dev-04', role: 'DB-Reader', time: '45m ago', risk: 'LOW' },
              { user: 'sec-09', role: 'Audit-Admin', time: '1h ago', risk: 'MEDIUM' },
              { user: 'ops-22', role: 'K8s-Master', time: '3h ago', risk: 'CRITICAL' },
            ].map((req, i) => (
              <div key={i} className="bg-slate-800/50 p-4 rounded-xl border border-slate-700 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-slate-700 flex items-center justify-center font-bold text-slate-300">
                    {req.user.split('-')[0][0].toUpperCase()}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">{req.user}</p>
                    <p className="text-xs text-slate-400">{req.role}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-xs text-slate-500 flex items-center gap-1 justify-end">
                    <Clock size={12} /> {req.time}
                  </p>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                    req.risk === 'CRITICAL' ? 'bg-rose-500/10 text-rose-400' : 
                    req.risk === 'HIGH' ? 'bg-orange-500/10 text-orange-400' : 'bg-blue-500/10 text-blue-400'
                  }`}>{req.risk}</span>
                </div>
              </div>
            ))}
          </div>
          <button className="mt-6 w-full py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-lg text-sm font-medium transition-all">
            Review All Requests
          </button>
        </div>
      </div>

      {/* Active Session Audit */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
        <div className="p-6 border-b border-slate-800 flex items-center justify-between">
          <h3 className="text-lg font-bold text-white">Live Privileged Sessions</h3>
          <div className="flex items-center gap-2 text-xs font-medium text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
            MONITORING ACTIVE
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-800/50 text-slate-400 text-xs uppercase tracking-wider">
              <tr>
                <th className="px-6 py-4 font-semibold">User Identity</th>
                <th className="px-6 py-4 font-semibold">PAW Environment</th>
                <th className="px-6 py-4 font-semibold">Target System</th>
                <th className="px-6 py-4 font-semibold">Time Remaining</th>
                <th className="px-6 py-4 font-semibold">Last Command</th>
                <th className="px-6 py-4 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {[
                { user: 'admin-jane', paw: 'PAW-EU-04', target: 'Azure-Prod', time: '14m', last: 'az account list', status: 'secure' },
                { user: 'architect-bob', paw: 'PAW-US-01', target: 'EKS-Main', time: '42m', last: 'kubectl get nodes', status: 'secure' },
                { user: 'db-mike', paw: 'PAW-ASIA-09', target: 'RDS-Primary', time: '08m', last: 'SELECT VERSION();', status: 'alert' },
              ].map((row, i) => (
                <tr key={i} className="hover:bg-slate-800/50 transition-all group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <UserCheck className="w-4 h-4 text-orange-400" />
                      <span className="text-sm font-medium text-slate-300">{row.user}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-xs font-mono text-slate-400">{row.paw}</td>
                  <td className="px-6 py-4 text-sm text-slate-300">{row.target}</td>
                  <td className="px-6 py-4 text-sm text-slate-400 font-medium">{row.time}</td>
                  <td className="px-6 py-4 font-mono text-[10px] text-slate-500">{row.last}</td>
                  <td className="px-6 py-4">
                    <button className="text-rose-400 hover:text-rose-300 text-xs font-bold uppercase tracking-wider">Terminate</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default PAWDashboard;
