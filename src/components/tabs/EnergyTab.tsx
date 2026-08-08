import React from 'react';
import { Zap, Flame, BatteryCharging, AlertTriangle, ShieldCheck, Thermometer } from 'lucide-react';
import { ResponsiveContainer, LineChart as ReLineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { Device, DeviceMetric } from '../../types';

interface EnergyTabProps {
  devices: Device[];
  metricsHistory: DeviceMetric[];
  maxTempThreshold: number;
}

export const EnergyTab: React.FC<EnergyTabProps> = ({
  devices,
  metricsHistory,
  maxTempThreshold,
}) => {
  // Aggregate power and temps
  const totalWatts = devices.reduce((acc, d) => acc + (d.status === 'COMPUTING' ? d.powerWatts : 12.0), 0);
  const avgTemp = devices.length > 0 ? Math.round(devices.reduce((acc, d) => acc + d.temperature, 0) / devices.length) : 0;
  const criticalCount = devices.filter((d) => d.temperature >= maxTempThreshold).length;

  const tempChartData = metricsHistory.length > 0
    ? metricsHistory.slice(-20).map((m) => ({
        time: new Date(m.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
        temperature: m.temperature,
        watts: m.powerWatts,
      }))
    : [
        { time: '12:00', temperature: 52, watts: 45 },
        { time: '12:05', temperature: 62, watts: 95 },
        { time: '12:10', temperature: 68, watts: 110 },
        { time: '12:15', temperature: 64, watts: 90 },
      ];

  return (
    <div id="energy-tab" className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-xl font-bold text-slate-100">Energy & Thermal Safety Engine</h2>
        <p className="text-xs text-slate-400">
          Continuous power consumption estimation and automated thermal throttling to protect hardware.
        </p>
      </div>

      {/* Safety State Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {/* Thermal Status Card */}
        <div className="bg-slate-900/80 border border-slate-800 p-4 rounded-xl flex items-center justify-between">
          <div>
            <div className="text-xs font-semibold text-slate-400">Thermal Safety Status</div>
            <div className="text-base font-bold mt-1 flex items-center space-x-2">
              {criticalCount > 0 ? (
                <span className="text-rose-400 flex items-center space-x-1">
                  <AlertTriangle className="w-4 h-4" />
                  <span>WARNING ({criticalCount} Hot)</span>
                </span>
              ) : (
                <span className="text-emerald-400 flex items-center space-x-1">
                  <ShieldCheck className="w-4 h-4" />
                  <span>SAFE (Limit: {maxTempThreshold}°C)</span>
                </span>
              )}
            </div>
            <div className="text-[11px] text-slate-500 mt-0.5">Average core temp: {avgTemp}°C</div>
          </div>
          <div className={`p-3 rounded-xl ${criticalCount > 0 ? 'bg-rose-500/10 text-rose-400' : 'bg-emerald-500/10 text-emerald-400'}`}>
            <Thermometer className="w-6 h-6" />
          </div>
        </div>

        {/* Total Power Draw */}
        <div className="bg-slate-900/80 border border-slate-800 p-4 rounded-xl flex items-center justify-between">
          <div>
            <div className="text-xs font-semibold text-slate-400">Network Power Draw</div>
            <div className="text-base font-bold text-slate-100 mt-1">
              {totalWatts.toFixed(1)} Watts
            </div>
            <div className="text-[11px] text-slate-500 mt-0.5">Est. energy: ~{(totalWatts * 0.001 * 24).toFixed(2)} kWh / day</div>
          </div>
          <div className="p-3 bg-amber-500/10 text-amber-400 rounded-xl">
            <Zap className="w-6 h-6" />
          </div>
        </div>

        {/* Power Source Breakdown */}
        <div className="bg-slate-900/80 border border-slate-800 p-4 rounded-xl flex items-center justify-between">
          <div>
            <div className="text-xs font-semibold text-slate-400">Power Policy Enforcer</div>
            <div className="text-base font-bold text-emerald-400 mt-1">
              AC Charging Required
            </div>
            <div className="text-[11px] text-slate-500 mt-0.5">Battery compute strictly forbidden</div>
          </div>
          <div className="p-3 bg-emerald-500/10 text-emerald-400 rounded-xl">
            <BatteryCharging className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Temperature Trend Line Chart */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-sm font-bold text-slate-200">Device Core Temperature History (°C)</h3>
            <p className="text-xs text-slate-400">Automatic workload throttling triggers if core temp exceeds {maxTempThreshold}°C</p>
          </div>
          <div className="px-3 py-1 bg-slate-800 text-slate-300 rounded-lg text-xs font-mono">
            Safety Limit: {maxTempThreshold}°C
          </div>
        </div>

        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <ReLineChart data={tempChartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
              <XAxis dataKey="time" stroke="#64748b" fontSize={10} tickLine={false} />
              <YAxis stroke="#64748b" fontSize={10} tickLine={false} domain={[30, 90]} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#0f172a',
                  borderColor: '#334155',
                  borderRadius: '0.75rem',
                  fontSize: '11px',
                }}
              />
              <Line type="monotone" dataKey="temperature" name="Temp °C" stroke="#f43f5e" strokeWidth={2.5} dot={false} />
            </ReLineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Device Thermal Breakdown Table */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 space-y-3">
        <h3 className="text-sm font-bold text-slate-200">Thermal & Energy Metrics per Device</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="bg-slate-950 text-slate-400 text-[11px] uppercase tracking-wider">
              <tr>
                <th className="p-3 font-semibold">Device</th>
                <th className="p-3 font-semibold">Status</th>
                <th className="p-3 font-semibold">Temperature</th>
                <th className="p-3 font-semibold">Power Source</th>
                <th className="p-3 font-semibold">Estimated Draw</th>
                <th className="p-3 font-semibold">Safety Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/80">
              {devices.map((dev) => (
                <tr key={dev.id} className="hover:bg-slate-800/40 transition">
                  <td className="p-3 font-semibold text-slate-100">{dev.name}</td>
                  <td className="p-3 font-mono font-bold text-cyan-400">{dev.status}</td>
                  <td className="p-3 font-bold">
                    <span className={dev.temperature >= maxTempThreshold ? 'text-rose-400' : 'text-amber-400'}>
                      {dev.temperature}°C
                    </span>
                  </td>
                  <td className="p-3 text-slate-300">
                    {dev.charging ? 'AC Plugged' : 'Battery (Paused)'}
                  </td>
                  <td className="p-3 font-mono text-slate-300">{dev.powerWatts} W</td>
                  <td className="p-3 text-[11px]">
                    {dev.temperature >= maxTempThreshold ? (
                      <span className="text-rose-400 font-bold">THROTTLED / PAUSED</span>
                    ) : (
                      <span className="text-emerald-400 font-medium">NORMAL</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
