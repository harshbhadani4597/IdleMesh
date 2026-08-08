import React from 'react';
import { Cpu, Power, RefreshCw, Terminal, AlertTriangle, ShieldCheck, Play, Pause, DollarSign } from 'lucide-react';
import { SystemOverview } from '../types';

interface HeaderProps {
  overview: SystemOverview;
  wsConnected: boolean;
  onToggleDemo: () => void;
  onToggleGlobalPause: () => void;
  onOpenConnectModal: () => void;
  onOpenCreateTaskModal: () => void;
  onOpenStartupModal: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  overview,
  wsConnected,
  onToggleDemo,
  onToggleGlobalPause,
  onOpenConnectModal,
  onOpenCreateTaskModal,
  onOpenStartupModal,
}) => {
  return (
    <header id="header-bar" className="bg-slate-900/80 backdrop-blur border-b border-slate-800 px-6 py-3 flex items-center justify-between sticky top-0 z-30">
      <div className="flex items-center space-x-4">
        {/* WebSocket Connection Status */}
        <div className="flex items-center space-x-2 bg-slate-800/80 px-3 py-1.5 rounded-full border border-slate-700 text-xs">
          <span className={`w-2.5 h-2.5 rounded-full ${wsConnected ? 'bg-emerald-500 animate-pulse' : 'bg-amber-500'}`} />
          <span className="text-slate-300 font-medium">
            {wsConnected ? 'WebSocket Live' : 'Reconnecting...'}
          </span>
        </div>

        {/* Demo Mode Badge */}
        <button
          id="demo-mode-toggle"
          onClick={onToggleDemo}
          className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition ${
            overview.demoMode
              ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 hover:bg-indigo-500/30'
              : 'bg-slate-800 text-slate-400 border border-slate-700 hover:bg-slate-700'
          }`}
          title="Toggle simulated demo devices"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${overview.demoMode ? 'animate-spin-slow' : ''}`} />
          <span>Demo Mode: {overview.demoMode ? 'ON (5 Simulated Nodes)' : 'OFF'}</span>
        </button>
      </div>

      {/* Action Controls */}
      <div className="flex items-center space-x-3">
        <button
          id="monetize-compute-btn"
          onClick={onOpenStartupModal}
          className="flex items-center space-x-2 bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-300 border border-emerald-500/40 px-3.5 py-2 rounded-lg text-xs font-bold transition cursor-pointer shadow-lg shadow-emerald-500/10"
          title="Share compute power with startups on a paid $/hour basis"
        >
          <DollarSign className="w-4 h-4 text-emerald-400" />
          <span>Share Compute with Startups ($/hr)</span>
        </button>

        <button
          id="connect-worker-btn"
          onClick={onOpenConnectModal}
          className="flex items-center space-x-2 bg-slate-800 hover:bg-slate-700 text-slate-200 px-3.5 py-2 rounded-lg border border-slate-700 text-xs font-medium transition cursor-pointer"
        >
          <Terminal className="w-4 h-4 text-cyan-400" />
          <span>Connect Physical Worker</span>
        </button>

        <button
          id="create-task-btn"
          onClick={onOpenCreateTaskModal}
          className="flex items-center space-x-2 bg-cyan-600 hover:bg-cyan-500 text-white px-3.5 py-2 rounded-lg text-xs font-semibold shadow-lg shadow-cyan-600/20 transition cursor-pointer"
        >
          <Cpu className="w-4 h-4" />
          <span>Dispatch Compute Task</span>
        </button>

        {/* Global Emergency Pause */}
        <button
          id="global-pause-btn"
          onClick={onToggleGlobalPause}
          className={`flex items-center space-x-2 px-3.5 py-2 rounded-lg text-xs font-semibold transition cursor-pointer border ${
            overview.globalPause
              ? 'bg-amber-500/20 border-amber-500/40 text-amber-300 hover:bg-amber-500/30'
              : 'bg-rose-500/10 border-rose-500/30 text-rose-400 hover:bg-rose-500/20'
          }`}
          title="Emergency Stop: Instantly halt or resume all network computing"
        >
          {overview.globalPause ? (
            <>
              <Play className="w-4 h-4 text-emerald-400" />
              <span>Resume Global Compute</span>
            </>
          ) : (
            <>
              <Pause className="w-4 h-4 text-rose-400" />
              <span>Global Emergency Pause</span>
            </>
          )}
        </button>
      </div>
    </header>
  );
};
