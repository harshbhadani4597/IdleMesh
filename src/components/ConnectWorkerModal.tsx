import React, { useState } from 'react';
import { X, Copy, Check, Terminal, Download, Shield, Cpu } from 'lucide-react';

interface ConnectWorkerModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ConnectWorkerModal: React.FC<ConnectWorkerModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [copiedCmd, setCopiedCmd] = useState(false);

  if (!isOpen) return null;

  const workerCmd = `pip install psutil requests && python idlemesh_worker.py --server ${window.location.origin}`;

  const copyToClipboard = () => {
    navigator.clipboard.writeText(workerCmd);
    setCopiedCmd(true);
    setTimeout(() => setCopiedCmd(false), 2000);
  };

  const handleDownloadWorkerScript = () => {
    const link = document.createElement('a');
    link.href = '/worker/idlemesh_worker.py';
    link.download = 'idlemesh_worker.py';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-2xl overflow-hidden shadow-2xl">
        {/* Header */}
        <div className="p-5 border-b border-slate-800 flex items-center justify-between bg-slate-950/50">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-cyan-500/20 text-cyan-400 rounded-lg">
              <Terminal className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-100">Connect Physical Compute Worker</h3>
              <p className="text-xs text-slate-400">Run the IdleMesh client on any Windows, macOS, or Linux device.</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-200 rounded-lg hover:bg-slate-800 transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-5">
          {/* Safety banner */}
          <div className="bg-cyan-500/10 border border-cyan-500/20 rounded-xl p-3.5 flex items-start space-x-3 text-xs text-cyan-200">
            <Shield className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
            <div>
              <span className="font-bold">Zero Remote Code Execution:</span> Workers execute only predefined mathematical and image processing workloads locally in isolated memory. Personal files are never accessed.
            </div>
          </div>

          {/* Steps */}
          <div className="space-y-4">
            <div>
              <div className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
                Step 1: Download Python Worker Script
              </div>
              <button
                onClick={handleDownloadWorkerScript}
                className="w-full flex items-center justify-center space-x-2 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 py-2.5 px-4 rounded-xl text-xs font-semibold transition cursor-pointer"
              >
                <Download className="w-4 h-4 text-cyan-400" />
                <span>Download idlemesh_worker.py</span>
              </button>
            </div>

            <div>
              <div className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
                Step 2: Run Worker Command in Terminal
              </div>
              <div className="bg-slate-950 border border-slate-800 rounded-xl p-3 flex items-center justify-between font-mono text-xs text-emerald-400">
                <span className="truncate mr-2">{workerCmd}</span>
                <button
                  onClick={copyToClipboard}
                  className="p-1.5 text-slate-400 hover:text-slate-200 hover:bg-slate-800 rounded-lg transition shrink-0 cursor-pointer"
                  title="Copy command"
                >
                  {copiedCmd ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div className="bg-slate-950/60 rounded-xl p-4 border border-slate-800/80 text-xs text-slate-400 space-y-2">
              <div className="font-semibold text-slate-300 flex items-center space-x-2">
                <Cpu className="w-4 h-4 text-cyan-400" />
                <span>Worker Client Capabilities:</span>
              </div>
              <ul className="list-disc list-inside space-y-1 text-slate-400 pl-1">
                <li>Detects CPU cores, RAM, and NVIDIA GPU automatically.</li>
                <li>Monitors keyboard/mouse input to pause instantly when user is active.</li>
                <li>Monitors thermal temperatures to avoid overheating.</li>
                <li>Only runs when device is plugged into AC power.</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-slate-800 bg-slate-950/50 flex justify-end">
          <button
            onClick={onClose}
            className="bg-slate-800 hover:bg-slate-700 text-slate-200 px-4 py-2 rounded-xl text-xs font-semibold transition cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
