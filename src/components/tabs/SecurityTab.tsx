import React from 'react';
import { ShieldCheck, Lock, FileX, Terminal, CheckCircle2, ShieldAlert } from 'lucide-react';
import { SecurityEvent } from '../../types';

interface SecurityTabProps {
  events: SecurityEvent[];
}

export const SecurityTab: React.FC<SecurityTabProps> = ({ events }) => {
  const securityPostures = [
    {
      title: 'Device Authentication',
      status: 'Protected',
      desc: 'Cryptographic HMAC tokens verify worker identity before granting job queue access.',
      icon: ShieldCheck,
      color: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30',
    },
    {
      title: 'Encrypted Communication',
      status: 'Enabled',
      desc: 'All WebSockets & REST heartbeats encrypted using TLS 1.3 over HTTPS.',
      icon: Lock,
      color: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/30',
    },
    {
      title: 'Task Payload Validation',
      status: 'Enabled',
      desc: 'Zero arbitrary remote code execution. Workers only execute whitelisted task type handlers.',
      icon: Terminal,
      color: 'text-purple-400 bg-purple-500/10 border-purple-500/30',
    },
    {
      title: 'Workload Isolation',
      status: 'Enabled',
      desc: 'Jobs run strictly in memory sandboxes with memory & runtime caps.',
      icon: CheckCircle2,
      color: 'text-blue-400 bg-blue-500/10 border-blue-500/30',
    },
    {
      title: 'Personal File Access',
      status: 'Disabled',
      desc: 'Workers strictly forbidden from accessing local filesystems or personal user data.',
      icon: FileX,
      color: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30',
    },
  ];

  return (
    <div id="security-tab" className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-xl font-bold text-slate-100">Security & Isolation Architecture</h2>
        <p className="text-xs text-slate-400">
          Strict security controls preventing unauthorized execution, data leaks, or hidden background mining.
        </p>
      </div>

      {/* Security Posture Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {securityPostures.map((sp, i) => {
          const Icon = sp.icon;
          return (
            <div
              key={i}
              className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 space-y-3"
            >
              <div className="flex items-center justify-between">
                <div className={`p-2.5 rounded-xl border ${sp.color}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-slate-950 border border-slate-800 text-emerald-400">
                  {sp.status}
                </span>
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-100">{sp.title}</h3>
                <p className="text-xs text-slate-400 mt-1 leading-relaxed">{sp.desc}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Live Security Audit Log Stream */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-sm font-bold text-slate-200">Real-Time Security Audit Log</h3>
            <p className="text-xs text-slate-400">System verification events & thermal policy enforcement</p>
          </div>
          <span className="text-xs text-cyan-400 font-mono font-semibold">● Auditing Active</span>
        </div>

        <div className="space-y-2.5 max-h-96 overflow-y-auto pr-1">
          {events.map((evt) => (
            <div
              key={evt.id}
              className="p-3 bg-slate-950 border border-slate-800/80 rounded-xl flex items-start justify-between text-xs font-mono space-x-3"
            >
              <div className="space-y-1">
                <div className="flex items-center space-x-2">
                  <span
                    className={`px-1.5 py-0.5 rounded text-[9px] font-bold ${
                      evt.severity === 'WARNING'
                        ? 'bg-amber-500/20 text-amber-300'
                        : evt.severity === 'CRITICAL'
                        ? 'bg-rose-500/20 text-rose-300'
                        : 'bg-cyan-500/20 text-cyan-300'
                    }`}
                  >
                    {evt.type}
                  </span>
                  <span className="text-slate-200 font-bold">{evt.deviceName}</span>
                  <span className="text-slate-500 text-[10px]">{new Date(evt.timestamp).toLocaleTimeString()}</span>
                </div>
                <p className="text-slate-300 text-[11px] font-sans">{evt.description}</p>
                <div className="text-cyan-400 text-[11px] font-sans font-semibold">
                  Action: {evt.actionTaken}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
