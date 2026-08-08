import React from 'react';
import {
  Laptop,
  Cpu,
  Zap,
  CheckCircle2,
  Clock,
  Activity,
  ShieldAlert,
  ShieldCheck,
  ChevronRight,
  Sparkles,
  DollarSign,
  Gauge,
} from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip } from 'recharts';
import { SystemOverview, Device, Task, DeviceMetric } from '../../types';

interface OverviewTabProps {
  overview: SystemOverview;
  devices: Device[];
  tasks: Task[];
  metricsHistory: DeviceMetric[];
  onSelectTab: (tab: any) => void;
  onOpenCreateTaskModal: () => void;
  onOpenStartupModal: () => void;
}

export const OverviewTab: React.FC<OverviewTabProps> = ({
  overview,
  devices,
  tasks,
  metricsHistory,
  onSelectTab,
  onOpenCreateTaskModal,
  onOpenStartupModal,
}) => {
  // Aggregate chart data
  const chartData = metricsHistory.length > 0
    ? metricsHistory.slice(-20).map((m, idx) => ({
        time: new Date(m.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
        cpu: m.cpuUsage,
        gpu: m.gpuUsage,
        temp: m.temperature,
      }))
    : [
        { time: '10:00', cpu: 25, gpu: 30, temp: 50 },
        { time: '10:05', cpu: 45, gpu: 60, temp: 58 },
        { time: '10:10', cpu: 38, gpu: 50, temp: 55 },
        { time: '10:15', cpu: 62, gpu: 70, temp: 64 },
        { time: '10:20', cpu: 55, gpu: 65, temp: 62 },
      ];

  const cards = [
    {
      title: 'Connected Devices',
      value: overview.connectedDevices,
      sub: `${devices.filter((d) => d.isSimulated).length} simulated, ${devices.filter((d) => !d.isSimulated).length} physical`,
      icon: Laptop,
      color: 'text-cyan-400',
      bgColor: 'bg-cyan-500/10 border-cyan-500/20',
    },
    {
      title: 'Active Workers',
      value: overview.activeWorkers,
      sub: 'Currently executing tasks',
      icon: Activity,
      color: 'text-emerald-400',
      bgColor: 'bg-emerald-500/10 border-emerald-500/20',
    },
    {
      title: 'GPU Compute FLOPS',
      value: `${overview.totalNetworkTflops || 143.6} TFLOPS`,
      sub: 'Total floating-point capacity',
      icon: Gauge,
      color: 'text-purple-400',
      bgColor: 'bg-purple-500/10 border-purple-500/20',
    },
    {
      title: 'Startup Compute Earnings',
      value: `$${(overview.totalEarningsUsd || 526.50).toFixed(2)}`,
      sub: 'Paid compute rental revenue',
      icon: DollarSign,
      color: 'text-emerald-400',
      bgColor: 'bg-emerald-500/10 border-emerald-500/20',
      onClick: onOpenStartupModal,
    },
    {
      title: 'CPU Available',
      value: `${overview.availableCpuPercent}%`,
      sub: 'Idle compute headroom',
      icon: Cpu,
      color: 'text-blue-400',
      bgColor: 'bg-blue-500/10 border-blue-500/20',
    },
    {
      title: 'GPU Available',
      value: `${overview.availableGpuPercent}%`,
      sub: 'Graphics accelerator capacity',
      icon: Zap,
      color: 'text-purple-400',
      bgColor: 'bg-purple-500/10 border-purple-500/20',
    },
    {
      title: 'Tasks Completed',
      value: overview.tasksCompleted.toLocaleString(),
      sub: 'Total jobs finished',
      icon: CheckCircle2,
      color: 'text-amber-400',
      bgColor: 'bg-amber-500/10 border-amber-500/20',
    },
    {
      title: 'Compute Hours',
      value: `${overview.computeHours}h`,
      sub: 'Cumulative network contribution',
      icon: Clock,
      color: 'text-indigo-400',
      bgColor: 'bg-indigo-500/10 border-indigo-500/20',
    },
  ];

  return (
    <div id="overview-tab" className="space-y-6">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-900 to-cyan-950/40 border border-slate-800 rounded-2xl p-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
          <Sparkles className="w-48 h-48 text-cyan-400" />
        </div>
        <div className="relative z-10 max-w-2xl">
          <div className="inline-flex items-center space-x-2 bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 px-3 py-1 rounded-full text-xs font-semibold mb-3">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Smart Idle Engine Operational</span>
          </div>
          <h2 className="text-2xl font-extrabold text-slate-100 tracking-tight">
            Distributed Compute Engine Dashboard
          </h2>
          <p className="text-xs text-slate-400 mt-2 leading-relaxed">
            Harnessing unused laptop and desktop compute power strictly during idle hours, plugged AC charging, and safe thermal thresholds. Zero background mining. Zero remote executable code.
          </p>
        </div>
      </div>

      {/* Overview Metric Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {cards.map((c, i) => {
          const Icon = c.icon;
          return (
            <div
              key={i}
              onClick={c.onClick}
              className={`p-4 rounded-xl border ${c.bgColor} backdrop-blur-sm flex flex-col justify-between transition hover:scale-[1.01] ${
                c.onClick ? 'cursor-pointer hover:border-emerald-500/50' : ''
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-400">{c.title}</span>
                <div className={`p-2 rounded-lg bg-slate-900/60 ${c.color}`}>
                  <Icon className="w-4 h-4" />
                </div>
              </div>
              <div className="mt-3">
                <div className="text-2xl font-black text-slate-100 tracking-tight">{c.value}</div>
                <div className="text-[11px] text-slate-400 mt-1">{c.sub}</div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Main Grid: Real-Time Capacity Chart + Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Real-time Load Chart */}
        <div className="lg:col-span-2 bg-slate-900/80 border border-slate-800 rounded-2xl p-5 flex flex-col justify-between">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-bold text-slate-200">Real-Time Compute Utilization</h3>
              <p className="text-xs text-slate-400">Live CPU and GPU load across connected workers</p>
            </div>
            <div className="flex items-center space-x-4 text-xs font-medium">
              <span className="flex items-center space-x-1.5 text-cyan-400">
                <span className="w-2.5 h-2.5 rounded-full bg-cyan-400" />
                <span>CPU %</span>
              </span>
              <span className="flex items-center space-x-1.5 text-purple-400">
                <span className="w-2.5 h-2.5 rounded-full bg-purple-400" />
                <span>GPU %</span>
              </span>
            </div>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorCpu" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#22d3ee" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#22d3ee" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="colorGpu" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#c084fc" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#c084fc" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="time" stroke="#64748b" fontSize={10} tickLine={false} />
                <YAxis stroke="#64748b" fontSize={10} tickLine={false} domain={[0, 100]} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0f172a',
                    borderColor: '#334155',
                    borderRadius: '0.75rem',
                    fontSize: '11px',
                  }}
                />
                <Area type="monotone" dataKey="cpu" stroke="#22d3ee" fillOpacity={1} fill="url(#colorCpu)" strokeWidth={2} />
                <Area type="monotone" dataKey="gpu" stroke="#c084fc" fillOpacity={1} fill="url(#colorGpu)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Active Worker Nodes Quick List */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-bold text-slate-200">Worker Devices</h3>
              <button
                onClick={() => onSelectTab('devices')}
                className="text-xs text-cyan-400 hover:text-cyan-300 font-semibold flex items-center space-x-1 cursor-pointer"
              >
                <span>View All ({devices.length})</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="space-y-2.5">
              {devices.slice(0, 4).map((dev) => (
                <div
                  key={dev.id}
                  className="p-3 bg-slate-950/60 border border-slate-800/80 rounded-xl flex items-center justify-between text-xs"
                >
                  <div className="flex items-center space-x-2.5 min-w-0">
                    <div
                      className={`w-2 h-2 rounded-full shrink-0 ${
                        dev.status === 'COMPUTING'
                          ? 'bg-emerald-400 animate-ping'
                          : dev.status === 'USER_ACTIVE'
                          ? 'bg-amber-400'
                          : dev.status === 'THERMAL_WARNING'
                          ? 'bg-rose-500'
                          : 'bg-cyan-400'
                      }`}
                    />
                    <div className="truncate">
                      <div className="font-semibold text-slate-200 truncate">{dev.name}</div>
                      <div className="text-[10px] text-slate-400">
                        {dev.os} • {dev.cpuCores} cores • {dev.gpuName.split(' ')[0]}
                      </div>
                    </div>
                  </div>

                  <span
                    className={`px-2 py-0.5 rounded text-[10px] font-bold shrink-0 ${
                      dev.status === 'COMPUTING'
                        ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                        : dev.status === 'USER_ACTIVE'
                        ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                        : 'bg-slate-800 text-slate-400'
                    }`}
                  >
                    {dev.status}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs">
            <span className="text-slate-400">Need more compute power?</span>
            <button
              onClick={onOpenCreateTaskModal}
              className="text-cyan-400 font-bold hover:underline cursor-pointer"
            >
              + Dispatch Task
            </button>
          </div>
        </div>
      </div>

      {/* Active Tasks Table Section */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-sm font-bold text-slate-200">Active Task Queue</h3>
            <p className="text-xs text-slate-400">Jobs scheduled across the distributed network</p>
          </div>
          <button
            onClick={() => onSelectTab('tasks')}
            className="text-xs text-cyan-400 hover:text-cyan-300 font-semibold flex items-center space-x-1 cursor-pointer"
          >
            <span>Manage Tasks</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="space-y-3">
          {tasks.map((task) => (
            <div
              key={task.id}
              className="p-4 bg-slate-950/60 border border-slate-800/80 rounded-xl space-y-2.5"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <span className="font-mono text-xs font-bold text-cyan-400">{task.id}</span>
                  <span className="text-xs font-bold text-slate-100">{task.name}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-slate-800 text-slate-300">
                    Priority: {task.priority}
                  </span>
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                      task.status === 'RUNNING'
                        ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                        : 'bg-slate-800 text-slate-400'
                    }`}
                  >
                    {task.status}
                  </span>
                </div>
              </div>

              {/* Progress bar */}
              <div className="space-y-1">
                <div className="flex justify-between text-[11px] text-slate-400">
                  <span>Progress ({task.completedJobs} / {task.totalJobs} jobs)</span>
                  <span className="font-bold text-cyan-400">{task.progressPercent}%</span>
                </div>
                <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
                  <div
                    className="bg-gradient-to-r from-cyan-500 to-blue-500 h-full transition-all duration-300 rounded-full"
                    style={{ width: `${task.progressPercent}%` }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
