import React, { useState } from 'react';
import { Network, Laptop, Server, Zap, Wifi, Radio, RefreshCw, CheckCircle } from 'lucide-react';
import { Device, SystemOverview } from '../../types';

interface NetworkTabProps {
  devices: Device[];
  overview: SystemOverview;
  wsConnected: boolean;
}

export const NetworkTab: React.FC<NetworkTabProps> = ({
  devices,
  overview,
  wsConnected,
}) => {
  const [selectedNode, setSelectedNode] = useState<Device | null>(null);

  return (
    <div id="network-tab" className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-xl font-bold text-slate-100">Distributed Mesh Network Topology</h2>
        <p className="text-xs text-slate-400">
          Real-time WebSocket telemetry connections between the central scheduler and worker nodes.
        </p>
      </div>

      {/* Network Overview Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-slate-900/80 border border-slate-800 p-4 rounded-xl flex items-center space-x-3">
          <div className="p-2.5 bg-cyan-500/10 text-cyan-400 rounded-lg">
            <Radio className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <div className="text-xs font-semibold text-slate-400">WebSocket Channel</div>
            <div className="text-sm font-bold text-slate-100 flex items-center space-x-1.5 mt-0.5">
              <span className={`w-2 h-2 rounded-full ${wsConnected ? 'bg-emerald-400' : 'bg-amber-400'}`} />
              <span>{wsConnected ? 'Connected (Port 3000)' : 'Reconnecting...'}</span>
            </div>
          </div>
        </div>

        <div className="bg-slate-900/80 border border-slate-800 p-4 rounded-xl flex items-center space-x-3">
          <div className="p-2.5 bg-purple-500/10 text-purple-400 rounded-lg">
            <Wifi className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xs font-semibold text-slate-400">Average Mesh Latency</div>
            <div className="text-sm font-bold text-slate-100 mt-0.5">14 ms (Peer-to-Peer Ready)</div>
          </div>
        </div>

        <div className="bg-slate-900/80 border border-slate-800 p-4 rounded-xl flex items-center space-x-3">
          <div className="p-2.5 bg-emerald-500/10 text-emerald-400 rounded-lg">
            <CheckCircle className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xs font-semibold text-slate-400">Workload Encryption</div>
            <div className="text-sm font-bold text-slate-100 mt-0.5">TLS 1.3 / AES-256 GCM</div>
          </div>
        </div>
      </div>

      {/* Interactive Topology Graph Canvas Area */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 min-h-[420px] relative flex flex-col items-center justify-center overflow-hidden">
        {/* Background Grid Accent */}
        <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:16px_16px] opacity-40 pointer-events-none" />

        {/* Central Scheduler Node */}
        <div className="relative z-10 flex flex-col items-center mb-16">
          <div className="w-20 h-20 bg-gradient-to-tr from-cyan-600 to-blue-600 rounded-2xl shadow-2xl shadow-cyan-500/30 border-2 border-cyan-400 flex items-center justify-center text-white p-4 animate-bounce-slow">
            <Server className="w-10 h-10" />
          </div>
          <div className="mt-2 text-center">
            <div className="text-xs font-bold text-slate-100 uppercase tracking-wider">IdleMesh Scheduler</div>
            <div className="text-[10px] text-cyan-400 font-mono">Central Coordinator Node</div>
          </div>
        </div>

        {/* Worker Nodes Ring Layout */}
        <div className="relative z-10 w-full max-w-4xl grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
          {devices.map((dev) => {
            const isComputing = dev.status === 'COMPUTING';
            const isUserActive = dev.status === 'USER_ACTIVE';
            return (
              <div
                key={dev.id}
                onClick={() => setSelectedNode(dev)}
                className={`p-4 rounded-2xl border backdrop-blur-md cursor-pointer transition transform hover:scale-105 flex flex-col items-center text-center ${
                  isComputing
                    ? 'bg-emerald-950/40 border-emerald-500/50 text-emerald-200 shadow-lg shadow-emerald-500/10'
                    : isUserActive
                    ? 'bg-amber-950/40 border-amber-500/50 text-amber-200'
                    : 'bg-slate-950/70 border-slate-800 text-slate-300 hover:border-slate-700'
                }`}
              >
                <div
                  className={`w-12 h-12 rounded-xl border flex items-center justify-center mb-2.5 ${
                    isComputing
                      ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-400'
                      : 'bg-slate-900 border-slate-800 text-slate-400'
                  }`}
                >
                  <Laptop className="w-6 h-6" />
                </div>

                <div className="text-xs font-bold truncate w-full">{dev.name}</div>
                <div className="text-[10px] text-slate-400 font-mono mt-0.5">{dev.ipAddress}</div>

                <div className="mt-2.5 pt-2 border-t border-slate-800/80 w-full text-[10px] space-y-1">
                  <div className="flex justify-between">
                    <span className="text-slate-500">Status:</span>
                    <span className="font-bold text-cyan-400">{dev.status}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Task:</span>
                    <span className="font-mono text-slate-300 truncate max-w-[80px]">
                      {dev.currentTaskId || 'None'}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Node Details Drawer Modal */}
      {selectedNode && (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-100">Node Telemetry: {selectedNode.name}</h3>
            <button
              onClick={() => setSelectedNode(null)}
              className="text-xs text-slate-400 hover:text-slate-200 font-semibold"
            >
              Close
            </button>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs bg-slate-950 p-3 rounded-xl border border-slate-800">
            <div>
              <span className="text-slate-500 block">Device ID:</span>
              <span className="font-mono text-slate-200">{selectedNode.id}</span>
            </div>
            <div>
              <span className="text-slate-500 block">API Key Signature:</span>
              <span className="font-mono text-emerald-400">{selectedNode.apiKey}</span>
            </div>
            <div>
              <span className="text-slate-500 block">Contribution Hours:</span>
              <span className="font-bold text-slate-200">{(selectedNode.contributionTimeSeconds / 3600).toFixed(2)} hrs</span>
            </div>
            <div>
              <span className="text-slate-500 block">Idle State:</span>
              <span className="font-bold text-cyan-400">{selectedNode.idle ? 'IDLE' : 'USER MOTION DETECTED'}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
