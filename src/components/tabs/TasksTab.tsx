import React from 'react';
import { Cpu, Play, Pause, Plus, CheckCircle, AlertCircle, Clock, Layers } from 'lucide-react';
import { Task, TaskPriority } from '../../types';

interface TasksTabProps {
  tasks: Task[];
  onOpenCreateTaskModal: () => void;
  onPauseTask: (id: string) => void;
  onResumeTask: (id: string) => void;
}

export const TasksTab: React.FC<TasksTabProps> = ({
  tasks,
  onOpenCreateTaskModal,
  onPauseTask,
  onResumeTask,
}) => {
  const getPriorityBadge = (priority: TaskPriority) => {
    switch (priority) {
      case 'CRITICAL':
        return 'bg-rose-500/20 text-rose-300 border-rose-500/40';
      case 'HIGH':
        return 'bg-amber-500/20 text-amber-300 border-amber-500/40';
      case 'MEDIUM':
        return 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40';
      default:
        return 'bg-slate-800 text-slate-400 border-slate-700';
    }
  };

  return (
    <div id="tasks-tab" className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-100">Distributed Compute Tasks</h2>
          <p className="text-xs text-slate-400">
            Create, manage, and monitor job queues distributed across idle mesh worker nodes.
          </p>
        </div>

        <button
          onClick={onOpenCreateTaskModal}
          className="bg-cyan-600 hover:bg-cyan-500 text-white px-4 py-2.5 rounded-xl text-xs font-semibold shadow-lg shadow-cyan-600/20 transition flex items-center justify-center space-x-2 shrink-0 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>+ Dispatch Compute Task</span>
        </button>
      </div>

      {/* Task Queue Cards */}
      <div className="space-y-4">
        {tasks.map((task) => (
          <div
            key={task.id}
            className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 space-y-4 hover:border-slate-700 transition"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center space-x-3">
                <div className="p-2.5 bg-cyan-500/10 text-cyan-400 rounded-xl border border-cyan-500/20">
                  <Cpu className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="font-mono text-xs font-bold text-cyan-400">{task.id}</span>
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold border ${getPriorityBadge(task.priority)}`}>
                      {task.priority} PRIORITY
                    </span>
                  </div>
                  <h3 className="text-sm font-bold text-slate-100 mt-1">{task.name}</h3>
                </div>
              </div>

              <div className="flex items-center space-x-3 shrink-0">
                <span
                  className={`px-3 py-1 rounded-full text-xs font-bold border ${
                    task.status === 'RUNNING'
                      ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                      : task.status === 'COMPLETED'
                      ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40'
                      : 'bg-slate-800 text-slate-400 border-slate-700'
                  }`}
                >
                  {task.status}
                </span>

                {task.status === 'RUNNING' ? (
                  <button
                    onClick={() => onPauseTask(task.id)}
                    className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl border border-slate-700 text-xs font-semibold transition cursor-pointer"
                    title="Pause task"
                  >
                    <Pause className="w-4 h-4 text-amber-400" />
                  </button>
                ) : task.status === 'PAUSED' ? (
                  <button
                    onClick={() => onResumeTask(task.id)}
                    className="p-2 bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 rounded-xl border border-emerald-500/40 text-xs font-semibold transition cursor-pointer"
                    title="Resume task"
                  >
                    <Play className="w-4 h-4" />
                  </button>
                ) : null}
              </div>
            </div>

            {/* Parameter & Stats Bar */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-slate-950/60 p-3 rounded-xl border border-slate-800/80 text-xs">
              <div>
                <span className="text-slate-500 text-[11px] block">Job Type</span>
                <span className="font-semibold text-slate-200 uppercase font-mono">{task.type.replace('_', ' ')}</span>
              </div>
              <div>
                <span className="text-slate-500 text-[11px] block">Sub-Job Chunks</span>
                <span className="font-semibold text-slate-200">{task.completedJobs} / {task.totalJobs} Completed</span>
              </div>
              <div>
                <span className="text-slate-500 text-[11px] block">Created At</span>
                <span className="font-semibold text-slate-300">{new Date(task.createdAt).toLocaleTimeString()}</span>
              </div>
              <div>
                <span className="text-slate-500 text-[11px] block">Execution Parameters</span>
                <span className="font-mono text-slate-400 text-[11px] truncate block">
                  {JSON.stringify(task.parameters)}
                </span>
              </div>
            </div>

            {/* Animated Progress Bar */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs">
                <span className="text-slate-400 font-medium">Network Completion Status</span>
                <span className="font-bold text-cyan-400">{task.progressPercent}%</span>
              </div>
              <div className="w-full bg-slate-950 rounded-full h-2.5 overflow-hidden border border-slate-800">
                <div
                  className={`h-full rounded-full transition-all duration-300 ${
                    task.status === 'COMPLETED'
                      ? 'bg-emerald-400'
                      : 'bg-gradient-to-r from-cyan-500 to-blue-500'
                  }`}
                  style={{ width: `${task.progressPercent}%` }}
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
