import React from 'react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend,
} from 'recharts';
import { LineChart, Cpu, Zap, Activity, Gauge, Server, HardDrive } from 'lucide-react';
import { Device, DeviceMetric } from '../../types';

interface PerformanceTabProps {
  devices: Device[];
  metricsHistory: DeviceMetric[];
}

export const PerformanceTab: React.FC<PerformanceTabProps> = ({
  devices,
  metricsHistory,
}) => {
  // GPU TFLOPS compute power per device
  const gpuFlopsData = devices.map((d) => ({
    name: d.name.split(' ')[0],
    gpuName: d.gpuName,
    tflops: d.gpuTflops || 10.0,
    vramUsed: d.gpuMemoryUsedGb || 4.0,
    vramTotal: d.gpuMemoryTotalGb || 16.0,
    gpuUsage: d.gpuUsage,
  }));

  // Chart telemetry stream
  const chartTelemetry = metricsHistory.length > 0
    ? metricsHistory.slice(-25).map((m) => ({
        time: new Date(m.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
        cpu: m.cpuUsage,
        gpu: m.gpuUsage,
        tflops: m.gpuTflops || 15.0,
        temp: m.temperature,
      }))
    : [
        { time: '12:00', cpu: 30, gpu: 25, tflops: 45, temp: 50 },
        { time: '12:01', cpu: 45, gpu: 50, tflops: 75, temp: 55 },
        { time: '12:02', cpu: 60, gpu: 70, tflops: 110, temp: 62 },
        { time: '12:03', cpu: 55, gpu: 65, tflops: 95, temp: 60 },
        { time: '12:04', cpu: 40, gpu: 35, tflops: 60, temp: 54 },
      ];

  const totalTflops = devices.reduce((acc, d) => acc + (d.gpuTflops || 0), 0).toFixed(1);

  return (
    <div id="performance-tab" className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-100">GPU & Computation Power Analytics</h2>
          <p className="text-xs text-slate-400">
            Real-time floating point compute throughput (TFLOPS), GPU VRAM allocation, and utilization curves.
          </p>
        </div>

        <div className="flex items-center space-x-3 bg-slate-900/80 border border-slate-800 px-4 py-2 rounded-xl text-xs">
          <div className="p-2 bg-purple-500/10 text-purple-400 rounded-lg">
            <Gauge className="w-5 h-5" />
          </div>
          <div>
            <div className="text-[11px] text-slate-400 font-semibold">Total Network Compute Power</div>
            <div className="text-base font-black text-purple-400 font-mono">{totalTflops} TFLOPS</div>
          </div>
        </div>
      </div>

      {/* GPU & FLOPS Primary Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Graph 1: GPU Compute Capacity (TFLOPS per Device) */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-slate-200">GPU FLOPS Compute Power (TFLOPS)</h3>
              <p className="text-xs text-slate-400">Floating point performance per hardware accelerator</p>
            </div>
            <div className="p-2 bg-purple-500/10 text-purple-400 rounded-lg">
              <Zap className="w-4 h-4" />
            </div>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={gpuFlopsData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="name" stroke="#64748b" fontSize={10} tickLine={false} />
                <YAxis stroke="#64748b" fontSize={10} tickLine={false} unit=" TFLOPS" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0f172a',
                    borderColor: '#334155',
                    borderRadius: '0.75rem',
                    fontSize: '11px',
                  }}
                />
                <Bar dataKey="tflops" name="Compute Power (TFLOPS)" fill="#c084fc" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Graph 2: GPU VRAM Memory Allocation (GB) */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-slate-200">GPU VRAM Memory Allocation</h3>
              <p className="text-xs text-slate-400">Used VRAM vs Total Dedicated VRAM (GB)</p>
            </div>
            <div className="p-2 bg-cyan-500/10 text-cyan-400 rounded-lg">
              <HardDrive className="w-4 h-4" />
            </div>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={gpuFlopsData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="name" stroke="#64748b" fontSize={10} tickLine={false} />
                <YAxis stroke="#64748b" fontSize={10} tickLine={false} unit=" GB" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0f172a',
                    borderColor: '#334155',
                    borderRadius: '0.75rem',
                    fontSize: '11px',
                  }}
                />
                <Bar dataKey="vramUsed" name="VRAM Used (GB)" fill="#22d3ee" radius={[6, 6, 0, 0]} />
                <Bar dataKey="vramTotal" name="VRAM Capacity (GB)" fill="#334155" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Real-time Telemetry Load Curves */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-sm font-bold text-slate-200">Real-Time Network GPU & CPU Utilization</h3>
            <p className="text-xs text-slate-400">Live compute load stream across all connected mesh nodes</p>
          </div>
          <div className="flex items-center space-x-4 text-xs font-semibold">
            <span className="flex items-center space-x-1 text-cyan-400">
              <span className="w-2.5 h-2.5 rounded-full bg-cyan-400" />
              <span>CPU %</span>
            </span>
            <span className="flex items-center space-x-1 text-purple-400">
              <span className="w-2.5 h-2.5 rounded-full bg-purple-400" />
              <span>GPU %</span>
            </span>
          </div>
        </div>

        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartTelemetry}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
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
              <Area type="monotone" dataKey="cpu" name="CPU Load %" stroke="#22d3ee" fill="#22d3ee" fillOpacity={0.2} strokeWidth={2} />
              <Area type="monotone" dataKey="gpu" name="GPU Load %" stroke="#c084fc" fill="#c084fc" fillOpacity={0.2} strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};
