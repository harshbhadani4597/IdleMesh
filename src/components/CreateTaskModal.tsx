import React, { useState } from 'react';
import { X, Cpu, Layers, Zap, Hash, ImageIcon, Calculator, BrainCircuit } from 'lucide-react';
import { JobType, TaskPriority } from '../types';

interface CreateTaskModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreateTask: (
    name: string,
    priority: TaskPriority,
    type: JobType,
    totalJobs: number,
    parameters: Record<string, any>
  ) => void;
}

export const CreateTaskModal: React.FC<CreateTaskModalProps> = ({
  isOpen,
  onClose,
  onCreateTask,
}) => {
  const [name, setName] = useState('');
  const [priority, setPriority] = useState<TaskPriority>('MEDIUM');
  const [jobType, setJobType] = useState<JobType>('matrix_multiplication');
  const [totalJobs, setTotalJobs] = useState(10);
  const [paramSize, setParamSize] = useState(1024);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    onCreateTask(name, priority, jobType, totalJobs, { size: paramSize });
    setName('');
    onClose();
  };

  const jobTypes: { id: JobType; title: string; desc: string; icon: React.FC<{ className?: string }> }[] = [
    {
      id: 'matrix_multiplication',
      title: 'Matrix Multiplication Batch',
      desc: 'Scientific linear algebra floating point operations (e.g. genomic or physics simulations).',
      icon: Layers,
    },
    {
      id: 'image_processing',
      title: 'Image Batch Processing',
      desc: 'Parallel satellite & medical image filtering, noise reduction, and edge detection.',
      icon: ImageIcon,
    },
    {
      id: 'hash_benchmark',
      title: 'Hash Benchmark Calculation',
      desc: 'Data verification & cryptographic integrity hashing benchmark (SHA-256).',
      icon: Hash,
    },
    {
      id: 'numerical_integration',
      title: 'Monte Carlo Numerical Integration',
      desc: 'High-precision probabilistic financial risk & particle physics estimation.',
      icon: Calculator,
    },
    {
      id: 'ml_inference',
      title: 'ML Matrix Inference',
      desc: 'Pre-quantized neural network weight tensor matrix evaluation.',
      icon: BrainCircuit,
    },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-xl overflow-hidden shadow-2xl">
        <div className="p-5 border-b border-slate-800 flex items-center justify-between bg-slate-950/50">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-cyan-500/20 text-cyan-400 rounded-lg">
              <Cpu className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-100">Dispatch Compute Task</h3>
              <p className="text-xs text-slate-400">Queue a new distributed computational workload across IdleMesh workers.</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-200 rounded-lg hover:bg-slate-800 transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              Task Name
            </label>
            <input
              type="text"
              required
              placeholder="e.g. Climate Model Grid Integration Batch 04"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-slate-100 focus:outline-none focus:border-cyan-500 transition"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Task Priority
              </label>
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value as TaskPriority)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-slate-100 focus:outline-none focus:border-cyan-500 transition"
              >
                <option value="LOW">Low Priority</option>
                <option value="MEDIUM">Medium Priority</option>
                <option value="HIGH">High Priority</option>
                <option value="CRITICAL">Critical Priority</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Sub-Job Count (Worker Chunks)
              </label>
              <input
                type="number"
                min={1}
                max={100}
                value={totalJobs}
                onChange={(e) => setTotalJobs(Number(e.target.value))}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-slate-100 focus:outline-none focus:border-cyan-500 transition"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-2">
              Predefined Safe Workload Type
            </label>
            <div className="space-y-2 max-h-52 overflow-y-auto pr-1">
              {jobTypes.map((jt) => {
                const Icon = jt.icon;
                const isSelected = jobType === jt.id;
                return (
                  <div
                    key={jt.id}
                    onClick={() => setJobType(jt.id)}
                    className={`p-3 rounded-xl border text-xs cursor-pointer transition flex items-start space-x-3 ${
                      isSelected
                        ? 'bg-cyan-500/15 border-cyan-500/50 text-slate-100'
                        : 'bg-slate-950/60 border-slate-800/80 text-slate-400 hover:bg-slate-800/50'
                    }`}
                  >
                    <div className={`p-2 rounded-lg shrink-0 mt-0.5 ${isSelected ? 'bg-cyan-500/20 text-cyan-400' : 'bg-slate-800 text-slate-500'}`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="font-semibold text-slate-200">{jt.title}</div>
                      <div className="text-[11px] text-slate-400 mt-0.5">{jt.desc}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="pt-3 border-t border-slate-800 flex justify-end space-x-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold rounded-xl transition cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-semibold rounded-xl transition shadow-lg shadow-cyan-600/20 cursor-pointer"
            >
              Queue Task
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
