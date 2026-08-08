import React, { useState } from 'react';
import {
  X,
  DollarSign,
  Zap,
  Building2,
  CheckCircle2,
  ArrowUpRight,
  ShieldCheck,
  CreditCard,
  Sparkles,
  TrendingUp,
  Cpu,
  Layers,
} from 'lucide-react';
import { StartupComputeContract } from '../types';

interface StartupComputeModalProps {
  isOpen: boolean;
  onClose: () => void;
  totalEarningsUsd: number;
}

export const StartupComputeModal: React.FC<StartupComputeModalProps> = ({
  isOpen,
  onClose,
  totalEarningsUsd,
}) => {
  const [contracts, setContracts] = useState<StartupComputeContract[]>([
    {
      id: 'contract-01',
      startupName: 'NeuroGen AI',
      logo: '🧠',
      category: 'Generative AI & LLM',
      workloadType: 'LLM Fine-Tuning & Quantization Batch',
      ratePerGpuHour: 0.45,
      assignedWorkersCount: 3,
      totalEarnedUsd: 142.50,
      requiredGpuVramGb: 12,
      status: 'ACTIVE',
      description: 'Rent compute for Llama-3 8B parameter fine-tuning on consumer GPUs during idle night hours.',
    },
    {
      id: 'contract-02',
      startupName: 'BioFold Labs',
      logo: '🧬',
      category: 'BioTech & HealthCare',
      workloadType: 'AlphaFold Protein Structure Prediction',
      ratePerGpuHour: 0.60,
      assignedWorkersCount: 2,
      totalEarnedUsd: 289.80,
      requiredGpuVramGb: 8,
      status: 'ACTIVE',
      description: 'Simulate molecular docking and protein folding matrix calculations across high-performance GPUs.',
    },
    {
      id: 'contract-03',
      startupName: 'Vivid Render Studio',
      logo: '🎬',
      category: '3D Graphics & VFX',
      workloadType: 'Blender Cycles 4K Ray-Tracing Batch',
      ratePerGpuHour: 0.35,
      assignedWorkersCount: 1,
      totalEarnedUsd: 94.20,
      requiredGpuVramGb: 6,
      status: 'ACTIVE',
      description: 'Distributed frame rendering for indie animated films and architectural visualization.',
    },
    {
      id: 'contract-04',
      startupName: 'VisionScale AI',
      logo: '👁️',
      category: 'Autonomous Driving & Vision',
      workloadType: 'YOLOv8 Edge Detection Benchmark',
      ratePerGpuHour: 0.50,
      assignedWorkersCount: 0,
      totalEarnedUsd: 0.00,
      requiredGpuVramGb: 8,
      status: 'PAUSED',
      description: 'Train camera object recognition datasets for robotics startups.',
    },
  ]);

  const [payoutEmail, setPayoutEmail] = useState('user.account@stripe.com');
  const [autoMatchHighestRate, setAutoMatchHighestRate] = useState(true);
  const [payoutSuccess, setPayoutSuccess] = useState(false);

  if (!isOpen) return null;

  const toggleContract = (id: string) => {
    setContracts((prev) =>
      prev.map((c) => {
        if (c.id === id) {
          const newStatus = c.status === 'ACTIVE' ? 'PAUSED' : 'ACTIVE';
          return { ...c, status: newStatus };
        }
        return c;
      })
    );
  };

  const handleRequestPayout = () => {
    setPayoutSuccess(true);
    setTimeout(() => setPayoutSuccess(false), 3000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-3xl overflow-hidden shadow-2xl max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="p-5 border-b border-slate-800 flex items-center justify-between bg-gradient-to-r from-slate-950 via-emerald-950/30 to-slate-950">
          <div className="flex items-center space-x-3">
            <div className="p-2.5 bg-emerald-500/20 text-emerald-400 rounded-xl border border-emerald-500/30">
              <DollarSign className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h3 className="text-base font-bold text-slate-100">Monetize Compute Power</h3>
                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                  PAID STARTUP MARKETPLACE
                </span>
              </div>
              <p className="text-xs text-slate-400">
                Share your idle GPU & CPU compute resources with verified AI startups on a paid $/hour basis.
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-200 rounded-lg hover:bg-slate-800 transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Scrollable Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          {/* Earnings Overview Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800/80">
              <div className="text-xs font-semibold text-slate-400">Total Revenue Earned</div>
              <div className="text-2xl font-black text-emerald-400 mt-1">${totalEarningsUsd.toFixed(2)}</div>
              <div className="text-[11px] text-slate-500 mt-0.5">Paid directly via Stripe / ACH</div>
            </div>

            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800/80">
              <div className="text-xs font-semibold text-slate-400">Est. Monthly Income</div>
              <div className="text-2xl font-black text-cyan-400 mt-1">$145.00 - $380.00</div>
              <div className="text-[11px] text-slate-500 mt-0.5">Based on 8h nightly idle compute</div>
            </div>

            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800/80">
              <div className="text-xs font-semibold text-slate-400">Active Startup Clients</div>
              <div className="text-2xl font-black text-purple-400 mt-1">
                {contracts.filter((c) => c.status === 'ACTIVE').length} Startups
              </div>
              <div className="text-[11px] text-slate-500 mt-0.5">Paying $0.35 - $0.60 / GPU-hour</div>
            </div>
          </div>

          {/* Auto Match Settings */}
          <div className="bg-slate-950/80 p-4 rounded-xl border border-slate-800 flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-cyan-500/10 text-cyan-400 rounded-lg">
                <Sparkles className="w-4 h-4" />
              </div>
              <div>
                <div className="text-xs font-bold text-slate-200">Smart Rate Maximizer</div>
                <div className="text-[11px] text-slate-400">
                  Automatically route idle GPUs to the highest paying startup contract ($/hour).
                </div>
              </div>
            </div>
            <input
              type="checkbox"
              checked={autoMatchHighestRate}
              onChange={(e) => setAutoMatchHighestRate(e.target.checked)}
              className="w-4 h-4 rounded bg-slate-900 border-slate-800 text-emerald-500 focus:ring-emerald-500 cursor-pointer"
            />
          </div>

          {/* Startup Rental Contracts List */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center space-x-2">
              <Building2 className="w-4 h-4 text-emerald-400" />
              <span>Available Startup Compute Contracts</span>
            </h4>

            <div className="space-y-3">
              {contracts.map((c) => (
                <div
                  key={c.id}
                  className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-3 hover:border-slate-700 transition"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div className="flex items-center space-x-3">
                      <span className="text-2xl p-2 bg-slate-900 rounded-xl border border-slate-800">{c.logo}</span>
                      <div>
                        <div className="flex items-center space-x-2">
                          <h5 className="text-sm font-bold text-slate-100">{c.startupName}</h5>
                          <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-slate-800 text-slate-300">
                            {c.category}
                          </span>
                        </div>
                        <p className="text-xs text-cyan-400 font-mono mt-0.5">{c.workloadType}</p>
                      </div>
                    </div>

                    <div className="flex items-center space-x-4 shrink-0">
                      <div className="text-right">
                        <div className="text-sm font-black text-emerald-400">${c.ratePerGpuHour.toFixed(2)} / GPU-hr</div>
                        <div className="text-[10px] text-slate-400">Earned: ${c.totalEarnedUsd.toFixed(2)}</div>
                      </div>

                      <button
                        onClick={() => toggleContract(c.id)}
                        className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
                          c.status === 'ACTIVE'
                            ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 hover:bg-emerald-500/30'
                            : 'bg-slate-800 text-slate-400 border border-slate-700 hover:bg-slate-700'
                        }`}
                      >
                        {c.status === 'ACTIVE' ? 'RENTING ACTIVE' : 'PAUSED'}
                      </button>
                    </div>
                  </div>

                  <p className="text-xs text-slate-400 leading-relaxed">{c.description}</p>

                  <div className="flex items-center justify-between text-[11px] text-slate-500 pt-2 border-t border-slate-900">
                    <span>Req VRAM: {c.requiredGpuVramGb}GB+</span>
                    <span>Assigned Workers: {c.assignedWorkersCount} GPUs</span>
                    <span className="text-emerald-400 font-semibold">100% Payout Guaranteed</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Payout Method Setup */}
          <div className="bg-slate-950/80 p-4 rounded-xl border border-slate-800 space-y-3">
            <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center space-x-2">
              <CreditCard className="w-4 h-4 text-purple-400" />
              <span>Automated Revenue Payout Method</span>
            </h4>

            <div className="flex flex-col sm:flex-row items-center gap-3">
              <input
                type="email"
                value={payoutEmail}
                onChange={(e) => setPayoutEmail(e.target.value)}
                placeholder="Stripe / PayPal / Bank email address"
                className="flex-1 w-full bg-slate-900 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-slate-100 focus:outline-none focus:border-emerald-500 transition"
              />
              <button
                onClick={handleRequestPayout}
                className="w-full sm:w-auto bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-2 px-4 rounded-xl text-xs shadow-lg shadow-emerald-600/20 transition flex items-center justify-center space-x-2 cursor-pointer shrink-0"
              >
                <ArrowUpRight className="w-4 h-4" />
                <span>Payout Earnings (${totalEarningsUsd.toFixed(2)})</span>
              </button>
            </div>

            {payoutSuccess && (
              <div className="text-xs text-emerald-400 font-bold flex items-center space-x-1 animate-fade-in">
                <CheckCircle2 className="w-4 h-4" />
                <span>Payout initiated! Funds sent to {payoutEmail}.</span>
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-slate-800 bg-slate-950 flex justify-between items-center text-xs text-slate-400">
          <div className="flex items-center space-x-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>Encrypted escrow smart contracts. Immediate payout settlement.</span>
          </div>
          <button
            onClick={onClose}
            className="bg-slate-800 hover:bg-slate-700 text-slate-200 px-4 py-2 rounded-xl text-xs font-semibold transition cursor-pointer"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
