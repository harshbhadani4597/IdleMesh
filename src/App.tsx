import React, { useState, useEffect } from 'react';
import { Sidebar, TabType } from './components/Sidebar';
import { Header } from './components/Header';
import { ConnectWorkerModal } from './components/ConnectWorkerModal';
import { CreateTaskModal } from './components/CreateTaskModal';
import { StartupComputeModal } from './components/StartupComputeModal';

import { OverviewTab } from './components/tabs/OverviewTab';
import { ResumeCraftTab } from './components/tabs/ResumeCraftTab';
import { DevicesTab } from './components/tabs/DevicesTab';
import { TasksTab } from './components/tabs/TasksTab';
import { NetworkTab } from './components/tabs/NetworkTab';
import { PerformanceTab } from './components/tabs/PerformanceTab';
import { EnergyTab } from './components/tabs/EnergyTab';
import { SecurityTab } from './components/tabs/SecurityTab';
import { SettingsTab } from './components/tabs/SettingsTab';

import {
  Device,
  Task,
  Job,
  DeviceMetric,
  SecurityEvent,
  SmartIdleConfig,
  SystemOverview,
  JobType,
  TaskPriority,
} from './types';

export default function App() {
  const [activeTab, setActiveTab] = useState<TabType>('overview');
  const [wsConnected, setWsConnected] = useState(false);

  const [overview, setOverview] = useState<SystemOverview>({
    connectedDevices: 5,
    activeWorkers: 2,
    availableCpuPercent: 62,
    availableGpuPercent: 71,
    totalNetworkTflops: 143.6,
    tasksCompleted: 1284,
    computeHours: 43.7,
    totalEarningsUsd: 526.50,
    networkStatus: 'HEALTHY',
    demoMode: true,
    globalPause: false,
  });

  const [devices, setDevices] = useState<Device[]>([]);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [jobs, setJobs] = useState<Job[]>([]);
  const [securityEvents, setSecurityEvents] = useState<SecurityEvent[]>([]);
  const [metricsHistory, setMetricsHistory] = useState<DeviceMetric[]>([]);
  const [config, setConfig] = useState<SmartIdleConfig>({
    minIdleTimeMinutes: 10,
    maxTemperature: 75,
    maxCpuAllocation: 70,
    maxGpuAllocation: 80,
    requireCharging: true,
    networkRequired: true,
  });

  const [isConnectModalOpen, setIsConnectModalOpen] = useState(false);
  const [isCreateTaskModalOpen, setIsCreateTaskModalOpen] = useState(false);
  const [isStartupModalOpen, setIsStartupModalOpen] = useState(false);

  // Initial REST fetch & WebSocket subscription
  useEffect(() => {
    fetchInitialData();
    connectWebSocket();
  }, []);

  const fetchInitialData = async () => {
    try {
      const [devRes, taskRes, netRes] = await Promise.all([
        fetch('/api/devices'),
        fetch('/api/tasks'),
        fetch('/api/network/status'),
      ]);

      if (devRes.ok) setDevices(await devRes.json());
      if (taskRes.ok) setTasks(await taskRes.json());
      if (netRes.ok) {
        const netData = await netRes.json();
        setOverview(netData.overview);
        if (netData.config) setConfig(netData.config);
      }
    } catch (err) {
      console.error('Error fetching initial data:', err);
    }
  };

  const connectWebSocket = () => {
    const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
    const wsUrl = `${protocol}//${window.location.host}/ws`;
    const socket = new WebSocket(wsUrl);

    socket.onopen = () => {
      setWsConnected(true);
    };

    socket.onmessage = (event) => {
      try {
        const msg = JSON.parse(event.data);
        if (msg.type === 'INIT_STATE') {
          setOverview(msg.payload.overview);
          setDevices(msg.payload.devices);
          setTasks(msg.payload.tasks);
          setJobs(msg.payload.jobs);
          setConfig(msg.payload.config);
          setSecurityEvents(msg.payload.securityEvents);
          setMetricsHistory(msg.payload.metricsHistory);
        } else if (msg.type === 'SYSTEM_TICK') {
          setOverview(msg.payload.overview);
          setDevices(msg.payload.devices);
          setTasks(msg.payload.tasks);
        } else if (msg.type === 'SECURITY_EVENT') {
          setSecurityEvents((prev) => [msg.payload, ...prev]);
        }
      } catch (err) {
        console.error('Error processing WS message:', err);
      }
    };

    socket.onclose = () => {
      setWsConnected(false);
      setTimeout(connectWebSocket, 3000);
    };

    socket.onerror = () => {
      setWsConnected(false);
    };
  };

  // API Handler Actions
  const handleToggleDemo = async () => {
    try {
      const res = await fetch('/api/demo/toggle', { method: 'POST' });
      if (res.ok) {
        const data = await res.json();
        setOverview((prev) => ({ ...prev, demoMode: data.demoMode }));
      }
    } catch (err) {
      console.error('Error toggling demo mode:', err);
    }
  };

  const handleToggleGlobalPause = async () => {
    try {
      const res = await fetch('/api/demo/global-pause', { method: 'POST' });
      if (res.ok) {
        const data = await res.json();
        setOverview((prev) => ({ ...prev, globalPause: data.globalPause }));
      }
    } catch (err) {
      console.error('Error toggling global pause:', err);
    }
  };

  const handlePauseDevice = async (id: string) => {
    await fetch(`/api/devices/${id}/pause`, { method: 'POST' });
  };

  const handleResumeDevice = async (id: string) => {
    await fetch(`/api/devices/${id}/resume`, { method: 'POST' });
  };

  const handleToggleUserActive = async (id: string) => {
    await fetch(`/api/devices/${id}/toggle-user-active`, { method: 'POST' });
  };

  const handleDeleteDevice = async (id: string) => {
    await fetch(`/api/devices/${id}`, { method: 'DELETE' });
    setDevices((prev) => prev.filter((d) => d.id !== id));
  };

  const handleCreateTask = async (
    name: string,
    priority: TaskPriority,
    type: JobType,
    totalJobs: number,
    parameters: Record<string, any>
  ) => {
    try {
      const res = await fetch('/api/tasks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, priority, type, totalJobs, parameters }),
      });
      if (res.ok) {
        const newTask = await res.json();
        setTasks((prev) => [newTask, ...prev]);
      }
    } catch (err) {
      console.error('Error creating task:', err);
    }
  };

  const handlePauseTask = async (id: string) => {
    await fetch(`/api/tasks/${id}/pause`, { method: 'POST' });
  };

  const handleResumeTask = async (id: string) => {
    await fetch(`/api/tasks/${id}/resume`, { method: 'POST' });
  };

  const handleUpdateConfig = async (newConfig: Partial<SmartIdleConfig>) => {
    try {
      const res = await fetch('/api/settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newConfig),
      });
      if (res.ok) {
        const updated = await res.json();
        setConfig(updated);
      }
    } catch (err) {
      console.error('Error updating config:', err);
    }
  };

  return (
    <div className="flex h-screen bg-slate-950 text-slate-100 font-sans antialiased overflow-hidden">
      {/* Sidebar */}
      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        activeWorkerCount={overview.activeWorkers}
      />

      {/* Main Content Viewport */}
      <div className="flex-1 flex flex-col h-screen overflow-y-auto min-w-0">
        <Header
          overview={overview}
          wsConnected={wsConnected}
          onToggleDemo={handleToggleDemo}
          onToggleGlobalPause={handleToggleGlobalPause}
          onOpenConnectModal={() => setIsConnectModalOpen(true)}
          onOpenCreateTaskModal={() => setIsCreateTaskModalOpen(true)}
          onOpenStartupModal={() => setIsStartupModalOpen(true)}
        />

        <main className="p-6 max-w-7xl w-full mx-auto space-y-6 pb-12">
          {activeTab === 'overview' && (
            <OverviewTab
              overview={overview}
              devices={devices}
              tasks={tasks}
              metricsHistory={metricsHistory}
              onSelectTab={setActiveTab}
              onOpenCreateTaskModal={() => setIsCreateTaskModalOpen(true)}
              onOpenStartupModal={() => setIsStartupModalOpen(true)}
            />
          )}

          {activeTab === 'resume-craft' && (
            <ResumeCraftTab
              onOpenCreateTaskModal={() => setIsCreateTaskModalOpen(true)}
            />
          )}

          {activeTab === 'devices' && (
            <DevicesTab
              devices={devices}
              onPauseDevice={handlePauseDevice}
              onResumeDevice={handleResumeDevice}
              onToggleUserActive={handleToggleUserActive}
              onDeleteDevice={handleDeleteDevice}
              onOpenConnectModal={() => setIsConnectModalOpen(true)}
            />
          )}

          {activeTab === 'tasks' && (
            <TasksTab
              tasks={tasks}
              onOpenCreateTaskModal={() => setIsCreateTaskModalOpen(true)}
              onPauseTask={handlePauseTask}
              onResumeTask={handleResumeTask}
            />
          )}

          {activeTab === 'network' && (
            <NetworkTab
              devices={devices}
              overview={overview}
              wsConnected={wsConnected}
            />
          )}

          {activeTab === 'performance' && (
            <PerformanceTab
              devices={devices}
              metricsHistory={metricsHistory}
            />
          )}

          {activeTab === 'energy' && (
            <EnergyTab
              devices={devices}
              metricsHistory={metricsHistory}
              maxTempThreshold={config.maxTemperature}
            />
          )}

          {activeTab === 'security' && (
            <SecurityTab events={securityEvents} />
          )}

          {activeTab === 'settings' && (
            <SettingsTab
              config={config}
              onUpdateConfig={handleUpdateConfig}
            />
          )}
        </main>
      </div>

      {/* Modals */}
      <ConnectWorkerModal
        isOpen={isConnectModalOpen}
        onClose={() => setIsConnectModalOpen(false)}
      />

      <CreateTaskModal
        isOpen={isCreateTaskModalOpen}
        onClose={() => setIsCreateTaskModalOpen(false)}
        onCreateTask={handleCreateTask}
      />

      <StartupComputeModal
        isOpen={isStartupModalOpen}
        onClose={() => setIsStartupModalOpen(false)}
        totalEarningsUsd={overview.totalEarningsUsd || 526.50}
      />
    </div>
  );
}
