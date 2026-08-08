import React, { useState } from 'react';
import {
  Laptop,
  Cpu,
  Zap,
  BatteryCharging,
  Battery,
  Flame,
  Pause,
  Play,
  UserCheck,
  UserX,
  Trash2,
  Search,
  CheckCircle2,
  AlertTriangle,
  RefreshCw,
  Terminal,
} from 'lucide-react';
import { Device, WorkerStatus } from '../../types';

interface DevicesTabProps {
  devices: Device[];
  onPauseDevice: (id: string) => void;
  onResumeDevice: (id: string) => void;
  onToggleUserActive: (id: string) => void;
  onDeleteDevice: (id: string) => void;
  onOpenConnectModal: () => void;
}

export const DevicesTab: React.FC<DevicesTabProps> = ({
  devices,
  onPauseDevice,
  onResumeDevice,
  onToggleUserActive,
  onDeleteDevice,
  onOpenConnectModal,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('ALL');

  const filteredDevices = devices.filter((dev) => {
    const matchesSearch =
      dev.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      dev.os.toLowerCase().includes(searchTerm.toLowerCase()) ||
      dev.gpuName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'ALL' || dev.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getStatusBadge = (status: WorkerStatus) => {
    switch (status) {
      case 'COMPUTING':
        return (
          <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 flex items-center space-x-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>COMPUTING</span>
          </span>
        );
      case 'IDLE':
        return (
          <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 flex items-center space-x-1.5">
            <span className="w-2 h-2 rounded-full bg-cyan-400" />
            <span>IDLE</span>
          </span>
        );
      case 'USER_ACTIVE':
        return (
          <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30 flex items-center space-x-1.5">
            <span className="w-2 h-2 rounded-full bg-amber-400" />
            <span>USER ACTIVE</span>
          </span>
        );
      case 'THERMAL_WARNING':
        return (
          <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-rose-500/20 text-rose-300 border border-rose-500/30 flex items-center space-x-1.5">
            <AlertTriangle className="w-3.5 h-3.5 text-rose-400" />
            <span>THERMAL WARNING</span>
          </span>
        );
      case 'PAUSED':
        return (
          <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-slate-800 text-slate-400 border border-slate-700">
            PAUSED
          </span>
        );
      default:
        return (
          <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-slate-800 text-slate-400">
            {status}
          </span>
        );
    }
  };

  return (
    <div id="devices-tab" className="space-y-6">
      {/* Header Controls */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-100">Registered Compute Devices</h2>
          <p className="text-xs text-slate-400">
            Monitor telemetry, smart idle conditions, and participation status across all worker nodes.
          </p>
        </div>

        <button
          onClick={onOpenConnectModal}
          className="bg-cyan-600 hover:bg-cyan-500 text-white px-4 py-2.5 rounded-xl text-xs font-semibold shadow-lg shadow-cyan-600/20 transition flex items-center justify-center space-x-2 shrink-0 cursor-pointer"
        >
          <Terminal className="w-4 h-4" />
          <span>+ Connect Physical Worker</span>
        </button>
      </div>

      {/* Search & Filter Bar */}
      <div className="flex flex-col sm:flex-row items-center gap-3 bg-slate-900/80 p-3 rounded-2xl border border-slate-800">
        <div className="relative flex-1 w-full">
          <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search devices by name, OS, GPU..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-3 py-2 text-xs text-slate-100 focus:outline-none focus:border-cyan-500 transition"
          />
        </div>

        <div className="flex items-center space-x-2 w-full sm:w-auto">
          <span className="text-xs text-slate-400 font-semibold shrink-0">Filter:</span>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-cyan-500 transition w-full sm:w-auto"
          >
            <option value="ALL">All Statuses</option>
            <option value="COMPUTING">Computing</option>
            <option value="IDLE">Idle</option>
            <option value="USER_ACTIVE">User Active</option>
            <option value="THERMAL_WARNING">Thermal Warning</option>
            <option value="PAUSED">Paused</option>
          </select>
        </div>
      </div>

      {/* Devices Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredDevices.map((dev) => (
          <div
            key={dev.id}
            className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 flex flex-col justify-between space-y-4 hover:border-slate-700 transition"
          >
            {/* Top header */}
            <div className="flex items-start justify-between">
              <div className="flex items-center space-x-3">
                <div className="p-2.5 bg-slate-950 border border-slate-800 rounded-xl text-cyan-400">
                  <Laptop className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-100">{dev.name}</h3>
                  <div className="text-[11px] text-slate-400 mt-0.5">
                    {dev.os} • {dev.cpuCores} Cores • {dev.ramTotalGb}GB RAM
                  </div>
                </div>
              </div>
              <div className="shrink-0">{getStatusBadge(dev.status)}</div>
            </div>

            {/* GPU Info */}
            <div className="bg-slate-950/60 p-2.5 rounded-xl border border-slate-800/80 text-xs text-slate-300 flex items-center justify-between">
              <span className="text-slate-400 text-[11px]">GPU:</span>
              <span className="font-semibold text-slate-200 truncate max-w-[200px]" title={dev.gpuName}>
                {dev.gpuName}
              </span>
            </div>

            {/* Telemetry Gauges */}
            <div className="grid grid-cols-2 gap-3 bg-slate-950/40 p-3 rounded-xl border border-slate-800/60 text-xs">
              <div>
                <div className="flex justify-between text-[11px] text-slate-400 mb-1">
                  <span>CPU Usage</span>
                  <span className="font-bold text-cyan-400">{dev.cpuUsage}%</span>
                </div>
                <div className="w-full bg-slate-800 rounded-full h-1.5 overflow-hidden">
                  <div
                    className="bg-cyan-400 h-full rounded-full transition-all duration-300"
                    style={{ width: `${dev.cpuUsage}%` }}
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-[11px] text-slate-400 mb-1">
                  <span>GPU Usage</span>
                  <span className="font-bold text-purple-400">{dev.gpuUsage}%</span>
                </div>
                <div className="w-full bg-slate-800 rounded-full h-1.5 overflow-hidden">
                  <div
                    className="bg-purple-400 h-full rounded-full transition-all duration-300"
                    style={{ width: `${dev.gpuUsage}%` }}
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-[11px] text-slate-400 mb-1">
                  <span>Temperature</span>
                  <span className={`font-bold ${dev.temperature >= 75 ? 'text-rose-400' : 'text-amber-400'}`}>
                    {dev.temperature}°C
                  </span>
                </div>
                <div className="w-full bg-slate-800 rounded-full h-1.5 overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${
                      dev.temperature >= 75 ? 'bg-rose-500' : 'bg-amber-400'
                    }`}
                    style={{ width: `${Math.min(100, (dev.temperature / 100) * 100)}%` }}
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-[11px] text-slate-400 mb-1">
                  <span>Power State</span>
                  <span className="font-bold text-emerald-400">
                    {dev.charging ? 'AC Plugged' : 'Battery'}
                  </span>
                </div>
                <div className="flex items-center space-x-1 text-[11px] text-emerald-400 font-semibold">
                  {dev.charging ? (
                    <BatteryCharging className="w-3.5 h-3.5" />
                  ) : (
                    <Battery className="w-3.5 h-3.5 text-amber-400" />
                  )}
                  <span>{dev.powerWatts}W draw</span>
                </div>
              </div>
            </div>

            {/* Current Job Status */}
            <div className="text-xs space-y-1">
              <div className="text-[11px] font-semibold text-slate-400">Active Task:</div>
              <div className="bg-slate-950 p-2 rounded-lg border border-slate-800/80 text-slate-300 font-mono text-[11px] truncate">
                {dev.currentTaskName || 'No assigned task (Idle)'}
              </div>
            </div>

            {/* Smart Idle Checklist */}
            <div className="pt-2 border-t border-slate-800/80 grid grid-cols-2 gap-2 text-[10px] text-slate-400">
              <div className="flex items-center space-x-1">
                <CheckCircle2 className={`w-3 h-3 ${dev.charging ? 'text-emerald-400' : 'text-slate-600'}`} />
                <span>Charging: {dev.charging ? 'YES' : 'NO'}</span>
              </div>
              <div className="flex items-center space-x-1">
                <CheckCircle2 className={`w-3 h-3 ${dev.idle ? 'text-emerald-400' : 'text-slate-600'}`} />
                <span>Idle: {dev.idle ? `${Math.round(dev.idleTimeSeconds / 60)}m` : 'ACTIVE'}</span>
              </div>
            </div>

            {/* Individual Controls */}
            <div className="pt-3 border-t border-slate-800 flex items-center justify-between gap-2">
              <div className="flex items-center space-x-2">
                {dev.status === 'PAUSED' ? (
                  <button
                    onClick={() => onResumeDevice(dev.id)}
                    className="px-3 py-1.5 bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-500/40 rounded-lg text-xs font-semibold flex items-center space-x-1.5 transition cursor-pointer"
                  >
                    <Play className="w-3.5 h-3.5" />
                    <span>Resume</span>
                  </button>
                ) : (
                  <button
                    onClick={() => onPauseDevice(dev.id)}
                    className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 rounded-lg text-xs font-semibold flex items-center space-x-1.5 transition cursor-pointer"
                  >
                    <Pause className="w-3.5 h-3.5 text-amber-400" />
                    <span>Pause</span>
                  </button>
                )}

                <button
                  onClick={() => onToggleUserActive(dev.id)}
                  className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 rounded-lg text-xs font-semibold flex items-center space-x-1.5 transition cursor-pointer"
                  title="Simulate user input movement to trigger auto-pause safety"
                >
                  {dev.idle ? <UserX className="w-3.5 h-3.5 text-amber-400" /> : <UserCheck className="w-3.5 h-3.5 text-emerald-400" />}
                  <span>{dev.idle ? 'Simulate User Active' : 'Make Idle'}</span>
                </button>
              </div>

              <button
                onClick={() => onDeleteDevice(dev.id)}
                className="p-1.5 text-slate-500 hover:text-rose-400 hover:bg-rose-500/10 rounded-lg transition cursor-pointer"
                title="Remove device"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
