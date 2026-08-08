export type ExperienceLevel = 'FRESHER' | 'EXPERIENCED';

export interface ResumeCraftRequest {
  level: ExperienceLevel;
  fullName: string;
  targetRole: string;
  currentSkills: string[];
  rawExperienceOrProjects: string;
  jobDescription?: string;
}

export interface ResumeCraftResponse {
  atsScore: number;
  enhancedSummary: string;
  optimizedBullets: string[];
  matchedKeywords: string[];
  missingKeywords: string[];
  gapAnalysis: string[];
  formattedMarkdown: string;
}

export type WorkerStatus =
  | 'ONLINE'
  | 'IDLE'
  | 'COMPUTING'
  | 'PAUSED'
  | 'USER_ACTIVE'
  | 'THERMAL_WARNING'
  | 'OFFLINE';

export type JobType =
  | 'matrix_multiplication'
  | 'image_processing'
  | 'hash_benchmark'
  | 'numerical_integration'
  | 'ml_inference'
  | 'resume_ats_screening';

export type TaskPriority = 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
export type TaskStatus = 'QUEUED' | 'RUNNING' | 'PAUSED' | 'COMPLETED' | 'FAILED';
export type JobStatus = 'PENDING' | 'ASSIGNED' | 'PROCESSING' | 'COMPLETED' | 'FAILED';

export interface Device {
  id: string;
  name: string;
  os: 'Windows' | 'macOS' | 'Linux';
  cpuUsage: number; // percentage
  cpuCores: number;
  ramUsage: number; // percentage
  ramTotalGb: number;
  gpuUsage: number; // percentage
  gpuName: string;
  gpuTflops: number; // Teraflops compute capacity
  gpuMemoryUsedGb: number;
  gpuMemoryTotalGb: number;
  temperature: number; // °C
  charging: boolean;
  idle: boolean;
  idleTimeSeconds: number;
  networkStatus: 'STABLE' | 'DEGRADED' | 'OFFLINE';
  currentTaskId?: string | null;
  currentJobId?: string | null;
  currentTaskName?: string | null;
  contributionTimeSeconds: number;
  status: WorkerStatus;
  lastSeen: string;
  isSimulated: boolean;
  ipAddress: string;
  apiKey: string;
  powerWatts: number;
}

export interface Task {
  id: string;
  name: string;
  priority: TaskPriority;
  type: JobType;
  parameters: Record<string, any>;
  totalJobs: number;
  completedJobs: number;
  failedJobs: number;
  assignedWorkerCount: number;
  status: TaskStatus;
  createdAt: string;
  startedAt?: string | null;
  completedAt?: string | null;
  progressPercent: number;
}

export interface Job {
  id: string;
  taskId: string;
  taskName: string;
  workerId?: string | null;
  workerName?: string | null;
  status: JobStatus;
  type: JobType;
  parameters: Record<string, any>;
  progress: number; // 0-100
  result?: any;
  assignedAt?: string | null;
  completedAt?: string | null;
}

export interface DeviceMetric {
  timestamp: string;
  deviceId: string;
  deviceName: string;
  cpuUsage: number;
  gpuUsage: number;
  gpuTflops: number;
  ramUsage: number;
  temperature: number;
  powerWatts: number;
  status: WorkerStatus;
}

export interface StartupComputeContract {
  id: string;
  startupName: string;
  logo: string;
  category: string;
  workloadType: string;
  ratePerGpuHour: number; // USD per GPU hour
  assignedWorkersCount: number;
  totalEarnedUsd: number;
  requiredGpuVramGb: number;
  status: 'ACTIVE' | 'PAUSED' | 'COMPLETED';
  description: string;
}

export interface SecurityEvent {
  id: string;
  timestamp: string;
  type: 'AUTH_SUCCESS' | 'TASK_VALIDATED' | 'ISOLATION_CHECK' | 'THERMAL_EVENT' | 'USER_INTERRUPT' | 'WORKER_REGISTERED' | 'STARTUP_CONTRACT_RENTAL';
  severity: 'INFO' | 'WARNING' | 'CRITICAL';
  deviceId: string;
  deviceName: string;
  description: string;
  actionTaken: string;
}

export interface SmartIdleConfig {
  minIdleTimeMinutes: number;
  maxTemperature: number;
  maxCpuAllocation: number;
  maxGpuAllocation: number;
  requireCharging: boolean;
  networkRequired: boolean;
}

export interface SystemOverview {
  connectedDevices: number;
  activeWorkers: number;
  availableCpuPercent: number;
  availableGpuPercent: number;
  totalNetworkTflops: number;
  tasksCompleted: number;
  computeHours: number;
  totalEarningsUsd: number;
  networkStatus: 'HEALTHY' | 'DEGRADED' | 'OFFLINE';
  demoMode: boolean;
  globalPause: boolean;
}
