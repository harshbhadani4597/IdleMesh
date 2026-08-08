import React, { useState } from 'react';
import { Settings, Save, Check, RefreshCcw, ShieldCheck, Zap, Thermometer } from 'lucide-react';
import { SmartIdleConfig } from '../../types';

interface SettingsTabProps {
  config: SmartIdleConfig;
  onUpdateConfig: (newConfig: Partial<SmartIdleConfig>) => void;
}

export const SettingsTab: React.FC<SettingsTabProps> = ({
  config,
  onUpdateConfig,
}) => {
  const [minIdleTimeMinutes, setMinIdleTimeMinutes] = useState(config.minIdleTimeMinutes);
  const [maxTemperature, setMaxTemperature] = useState(config.maxTemperature);
  const [maxCpuAllocation, setMaxCpuAllocation] = useState(config.maxCpuAllocation);
  const [maxGpuAllocation, setMaxGpuAllocation] = useState(config.maxGpuAllocation);
  const [requireCharging, setRequireCharging] = useState(config.requireCharging);
  const [networkRequired, setNetworkRequired] = useState(config.networkRequired);

  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateConfig({
      minIdleTimeMinutes: Number(minIdleTimeMinutes),
      maxTemperature: Number(maxTemperature),
      maxCpuAllocation: Number(maxCpuAllocation),
      maxGpuAllocation: Number(maxGpuAllocation),
      requireCharging,
      networkRequired,
    });

    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  const handleResetDefaults = () => {
    setMinIdleTimeMinutes(10);
    setMaxTemperature(75);
    setMaxCpuAllocation(70);
    setMaxGpuAllocation(80);
    setRequireCharging(true);
    setNetworkRequired(true);
  };

  return (
    <div id="settings-tab" className="space-y-6 max-w-4xl">
      {/* Header */}
      <div>
        <h2 className="text-xl font-bold text-slate-100">Smart Idle Engine Settings</h2>
        <p className="text-xs text-slate-400">
          Configure network-wide participation rules and safety limits enforced across all connected compute workers.
        </p>
      </div>

      {/* Settings Form */}
      <form onSubmit={handleSubmit} className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 space-y-6">
        {/* Idle Thresholds */}
        <div className="space-y-4">
          <h3 className="text-sm font-bold text-slate-200 flex items-center space-x-2 border-b border-slate-800 pb-2">
            <ShieldCheck className="w-4 h-4 text-cyan-400" />
            <span>Idle Eligibility Policy</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Minimum Idle Time Before Computing (Minutes)
              </label>
              <input
                type="number"
                min={1}
                max={60}
                value={minIdleTimeMinutes}
                onChange={(e) => setMinIdleTimeMinutes(Number(e.target.value))}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-slate-100 focus:outline-none focus:border-cyan-500 transition"
              />
              <p className="text-[11px] text-slate-500 mt-1">Default: 10 minutes idle</p>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Maximum Temperature Thermal Limit (°C)
              </label>
              <input
                type="number"
                min={50}
                max={90}
                value={maxTemperature}
                onChange={(e) => setMaxTemperature(Number(e.target.value))}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-slate-100 focus:outline-none focus:border-cyan-500 transition"
              />
              <p className="text-[11px] text-slate-500 mt-1">Default: 75°C max</p>
            </div>
          </div>
        </div>

        {/* Resource Capping */}
        <div className="space-y-4">
          <h3 className="text-sm font-bold text-slate-200 flex items-center space-x-2 border-b border-slate-800 pb-2">
            <Zap className="w-4 h-4 text-purple-400" />
            <span>Resource Allocation Capping</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Maximum CPU Allocation Cap (%)
              </label>
              <input
                type="number"
                min={10}
                max={95}
                value={maxCpuAllocation}
                onChange={(e) => setMaxCpuAllocation(Number(e.target.value))}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-slate-100 focus:outline-none focus:border-cyan-500 transition"
              />
              <p className="text-[11px] text-slate-500 mt-1">Default: 70% CPU cap</p>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Maximum GPU Allocation Cap (%)
              </label>
              <input
                type="number"
                min={10}
                max={95}
                value={maxGpuAllocation}
                onChange={(e) => setMaxGpuAllocation(Number(e.target.value))}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-slate-100 focus:outline-none focus:border-cyan-500 transition"
              />
              <p className="text-[11px] text-slate-500 mt-1">Default: 80% GPU cap</p>
            </div>
          </div>
        </div>

        {/* Power & Network Toggles */}
        <div className="space-y-4">
          <h3 className="text-sm font-bold text-slate-200 flex items-center space-x-2 border-b border-slate-800 pb-2">
            <Thermometer className="w-4 h-4 text-emerald-400" />
            <span>Hardware Protection Locks</span>
          </h3>

          <div className="space-y-3">
            <label className="flex items-center space-x-3 cursor-pointer">
              <input
                type="checkbox"
                checked={requireCharging}
                onChange={(e) => setRequireCharging(e.target.checked)}
                className="w-4 h-4 rounded bg-slate-950 border-slate-800 text-cyan-500 focus:ring-cyan-500"
              />
              <span className="text-xs text-slate-200 font-semibold">
                Require AC Charging / Plugged Power (Strictly disallow compute on battery)
              </span>
            </label>

            <label className="flex items-center space-x-3 cursor-pointer">
              <input
                type="checkbox"
                checked={networkRequired}
                onChange={(e) => setNetworkRequired(e.target.checked)}
                className="w-4 h-4 rounded bg-slate-950 border-slate-800 text-cyan-500 focus:ring-cyan-500"
              />
              <span className="text-xs text-slate-200 font-semibold">
                Require Active Network Connection before requesting sub-jobs
              </span>
            </label>
          </div>
        </div>

        {/* Buttons & Confirmation */}
        <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
          <button
            type="button"
            onClick={handleResetDefaults}
            className="flex items-center space-x-2 text-xs text-slate-400 hover:text-slate-200 font-semibold cursor-pointer"
          >
            <RefreshCcw className="w-3.5 h-3.5" />
            <span>Reset Default Policy</span>
          </button>

          <div className="flex items-center space-x-3">
            {savedSuccess && (
              <span className="text-xs text-emerald-400 font-bold flex items-center space-x-1 animate-fade-in">
                <Check className="w-4 h-4" />
                <span>Policy Applied!</span>
              </span>
            )}
            <button
              type="submit"
              className="bg-cyan-600 hover:bg-cyan-500 text-white px-5 py-2.5 rounded-xl text-xs font-semibold shadow-lg shadow-cyan-600/20 transition flex items-center space-x-2 cursor-pointer"
            >
              <Save className="w-4 h-4" />
              <span>Apply Policy Settings</span>
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};
