import React from 'react';
import {
  LayoutDashboard,
  Laptop,
  Cpu,
  Network,
  LineChart,
  Zap,
  ShieldCheck,
  Settings,
  Layers,
  Sparkles,
} from 'lucide-react';

export type TabType =
  | 'overview'
  | 'resume-craft'
  | 'devices'
  | 'tasks'
  | 'network'
  | 'performance'
  | 'energy'
  | 'security'
  | 'settings';

interface SidebarProps {
  activeTab: TabType;
  setActiveTab: (tab: TabType) => void;
  activeWorkerCount: number;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  setActiveTab,
  activeWorkerCount,
}) => {
  const navItems: { id: TabType; label: string; icon: React.FC<{ className?: string }>; badge?: string | number }[] = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'resume-craft', label: 'ResumeCraft AI', icon: Sparkles, badge: 'AI Tool' },
    { id: 'devices', label: 'Devices', icon: Laptop, badge: activeWorkerCount },
    { id: 'tasks', label: 'Compute Tasks', icon: Cpu },
    { id: 'network', label: 'Network', icon: Network },
    { id: 'performance', label: 'Performance', icon: LineChart },
    { id: 'energy', label: 'Energy & Thermal', icon: Zap },
    { id: 'security', label: 'Security', icon: ShieldCheck },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <aside id="main-sidebar" className="w-64 bg-slate-950 border-r border-slate-800 flex flex-col justify-between h-screen sticky top-0 shrink-0 select-none">
      <div>
        {/* Brand Header */}
        <div className="p-5 border-b border-slate-800/80">
          <div className="flex items-center space-x-3">
            <div className="p-2.5 bg-gradient-to-tr from-cyan-500 to-blue-600 rounded-xl shadow-lg shadow-cyan-500/20 text-white">
              <Layers className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-slate-100 tracking-tight leading-none">
                IdleMesh
              </h1>
              <p className="text-[11px] font-medium text-cyan-400 mt-1 tracking-wide uppercase">
                Smart Distributed Compute
              </p>
            </div>
          </div>
        </div>

        {/* Navigation Menu */}
        <nav className="p-3 space-y-1 mt-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                id={`nav-item-${item.id}`}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-lg text-xs font-semibold transition-all duration-150 cursor-pointer ${
                  isActive
                    ? 'bg-cyan-500/15 text-cyan-300 border border-cyan-500/30 font-bold'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/80'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <Icon className={`w-4 h-4 ${isActive ? 'text-cyan-400' : 'text-slate-500'}`} />
                  <span>{item.label}</span>
                </div>
                {item.badge !== undefined && item.badge > 0 && (
                  <span className="bg-cyan-500/20 text-cyan-300 px-2 py-0.5 rounded-full text-[10px] font-bold">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Footer Tagline & Status */}
      <div className="p-4 border-t border-slate-800/80 bg-slate-900/40">
        <div className="text-[11px] text-slate-400 italic">
          &ldquo;Turn Idle Devices Into Intelligent Compute.&rdquo;
        </div>
        <div className="mt-2 text-[10px] text-slate-500 font-mono flex items-center justify-between">
          <span>Version: MVP 1.0</span>
          <span className="text-emerald-400 font-semibold">● Operational</span>
        </div>
      </div>
    </aside>
  );
};
