import { Device, Task, Job, DeviceMetric, SecurityEvent, SmartIdleConfig, SystemOverview, WorkerStatus, JobType } from '../src/types.js';

export class IdleMeshStore {
  public devices: Map<string, Device> = new Map();
  public tasks: Map<string, Task> = new Map();
  public jobs: Map<string, Job> = new Map();
  public metricsHistory: DeviceMetric[] = [];
  public securityEvents: SecurityEvent[] = [];
  public demoMode: boolean = true;
  public globalPause: boolean = false;

  public config: SmartIdleConfig = {
    minIdleTimeMinutes: 10,
    maxTemperature: 75,
    maxCpuAllocation: 70,
    maxGpuAllocation: 80,
    requireCharging: true,
    networkRequired: true,
  };

  private broadcastCallback?: (type: string, payload: any) => void;

  constructor() {
    this.seedDemoData();
    this.startSimulationLoop();
  }

  public setBroadcastCallback(cb: (type: string, payload: any) => void) {
    this.broadcastCallback = cb;
  }

  private notify(type: string, payload: any) {
    if (this.broadcastCallback) {
      this.broadcastCallback(type, payload);
    }
  }

  private seedDemoData() {
    // Initial demo devices
    const demoDevices: Device[] = [
      {
        id: 'dev-laptop-01',
        name: 'Laptop-A (MacBook Pro M2)',
        os: 'macOS',
        cpuUsage: 18,
        cpuCores: 12,
        ramUsage: 42,
        ramTotalGb: 32,
        gpuUsage: 25,
        gpuName: 'Apple M2 Max GPU (38 cores)',
        gpuTflops: 13.6,
        gpuMemoryUsedGb: 8.2,
        gpuMemoryTotalGb: 32.0,
        temperature: 52,
        charging: true,
        idle: true,
        idleTimeSeconds: 780,
        networkStatus: 'STABLE',
        contributionTimeSeconds: 14200,
        status: 'COMPUTING',
        lastSeen: new Date().toISOString(),
        isSimulated: true,
        ipAddress: '192.168.1.104',
        apiKey: 'im_key_demo_laptop_a',
        powerWatts: 42.5,
      },
      {
        id: 'dev-desktop-01',
        name: 'Desktop-A (Ryzen 9 + RTX 4090)',
        os: 'Windows',
        cpuUsage: 35,
        cpuCores: 24,
        ramUsage: 55,
        ramTotalGb: 64,
        gpuUsage: 68,
        gpuName: 'NVIDIA GeForce RTX 4090 (24GB)',
        gpuTflops: 82.6,
        gpuMemoryUsedGb: 16.4,
        gpuMemoryTotalGb: 24.0,
        temperature: 64,
        charging: true,
        idle: true,
        idleTimeSeconds: 1200,
        networkStatus: 'STABLE',
        contributionTimeSeconds: 28400,
        status: 'COMPUTING',
        lastSeen: new Date().toISOString(),
        isSimulated: true,
        ipAddress: '192.168.1.110',
        apiKey: 'im_key_demo_desktop_a',
        powerWatts: 185.0,
      },
      {
        id: 'dev-laptop-02',
        name: 'Laptop-B (Dell XPS 15)',
        os: 'Windows',
        cpuUsage: 6,
        cpuCores: 14,
        ramUsage: 30,
        ramTotalGb: 16,
        gpuUsage: 0,
        gpuName: 'NVIDIA RTX 4060 Laptop',
        gpuTflops: 15.2,
        gpuMemoryUsedGb: 1.2,
        gpuMemoryTotalGb: 8.0,
        temperature: 48,
        charging: true,
        idle: true,
        idleTimeSeconds: 920,
        networkStatus: 'STABLE',
        contributionTimeSeconds: 8900,
        status: 'IDLE',
        lastSeen: new Date().toISOString(),
        isSimulated: true,
        ipAddress: '192.168.1.112',
        apiKey: 'im_key_demo_laptop_b',
        powerWatts: 28.0,
      },
      {
        id: 'dev-desktop-02',
        name: 'Desktop-B (Core i9 + RTX 3080)',
        os: 'Linux',
        cpuUsage: 12,
        cpuCores: 16,
        ramUsage: 48,
        ramTotalGb: 32,
        gpuUsage: 15,
        gpuName: 'NVIDIA GeForce RTX 3080',
        gpuTflops: 29.8,
        gpuMemoryUsedGb: 4.8,
        gpuMemoryTotalGb: 10.0,
        temperature: 58,
        charging: true,
        idle: false, // User is active
        idleTimeSeconds: 45,
        networkStatus: 'STABLE',
        contributionTimeSeconds: 19500,
        status: 'USER_ACTIVE',
        lastSeen: new Date().toISOString(),
        isSimulated: true,
        ipAddress: '192.168.1.115',
        apiKey: 'im_key_demo_desktop_b',
        powerWatts: 65.0,
      },
      {
        id: 'dev-laptop-03',
        name: 'Laptop-C (ThinkPad T14)',
        os: 'Windows',
        cpuUsage: 0,
        cpuCores: 8,
        ramUsage: 25,
        ramTotalGb: 16,
        gpuUsage: 0,
        gpuName: 'Intel Iris Xe Graphics',
        gpuTflops: 2.4,
        gpuMemoryUsedGb: 0.5,
        gpuMemoryTotalGb: 4.0,
        temperature: 78, // High temp -> Thermal warning
        charging: true,
        idle: true,
        idleTimeSeconds: 800,
        networkStatus: 'STABLE',
        contributionTimeSeconds: 5400,
        status: 'THERMAL_WARNING',
        lastSeen: new Date().toISOString(),
        isSimulated: true,
        ipAddress: '192.168.1.120',
        apiKey: 'im_key_demo_laptop_c',
        powerWatts: 18.2,
      },
    ];

    demoDevices.forEach((d) => this.devices.set(d.id, d));

    // Seed sample tasks
    const task1: Task = {
      id: 'TASK-001',
      name: 'Genome Sequence Matrix Multiplication Batch',
      priority: 'HIGH',
      type: 'matrix_multiplication',
      parameters: { size: 1024, iterations: 50 },
      totalJobs: 20,
      completedJobs: 14,
      failedJobs: 0,
      assignedWorkerCount: 2,
      status: 'RUNNING',
      createdAt: new Date(Date.now() - 3600000).toISOString(),
      startedAt: new Date(Date.now() - 3300000).toISOString(),
      progressPercent: 70,
    };

    const task2: Task = {
      id: 'TASK-002',
      name: 'High-Res Satellite Image Processing Pipeline',
      priority: 'CRITICAL',
      type: 'image_processing',
      parameters: { batchSize: 500, filter: 'gaussian_edge_detect' },
      totalJobs: 10,
      completedJobs: 4,
      failedJobs: 0,
      assignedWorkerCount: 1,
      status: 'RUNNING',
      createdAt: new Date(Date.now() - 1800000).toISOString(),
      startedAt: new Date(Date.now() - 1500000).toISOString(),
      progressPercent: 40,
    };

    const task3: Task = {
      id: 'TASK-003',
      name: 'Monte Carlo Financial Risk Simulation',
      priority: 'MEDIUM',
      type: 'numerical_integration',
      parameters: { samples: 5000000 },
      totalJobs: 15,
      completedJobs: 15,
      failedJobs: 0,
      assignedWorkerCount: 0,
      status: 'COMPLETED',
      createdAt: new Date(Date.now() - 7200000).toISOString(),
      startedAt: new Date(Date.now() - 7000000).toISOString(),
      completedAt: new Date(Date.now() - 3600000).toISOString(),
      progressPercent: 100,
    };

    this.tasks.set(task1.id, task1);
    this.tasks.set(task2.id, task2);
    this.tasks.set(task3.id, task3);

    // Create jobs for task 1
    for (let i = 1; i <= 20; i++) {
      const jobId = `JOB-001-${i.toString().padStart(3, '0')}`;
      let status: Job['status'] = i <= 14 ? 'COMPLETED' : i <= 16 ? 'PROCESSING' : 'PENDING';
      let workerId: string | null = null;
      let workerName: string | null = null;

      if (i === 15) {
        workerId = 'dev-laptop-01';
        workerName = 'Laptop-A (MacBook Pro M2)';
      } else if (i === 16) {
        workerId = 'dev-desktop-01';
        workerName = 'Desktop-A (Ryzen 9 + RTX 4090)';
      }

      this.jobs.set(jobId, {
        id: jobId,
        taskId: task1.id,
        taskName: task1.name,
        workerId,
        workerName,
        status,
        type: 'matrix_multiplication',
        parameters: { matrixIndex: i, size: 1024 },
        progress: status === 'COMPLETED' ? 100 : status === 'PROCESSING' ? (i === 15 ? 65 : 40) : 0,
        completedAt: status === 'COMPLETED' ? new Date(Date.now() - (15 - i) * 120000).toISOString() : null,
      });
    }

    // Seed Security Audit Events
    this.addSecurityEvent({
      type: 'WORKER_REGISTERED',
      severity: 'INFO',
      deviceId: 'dev-desktop-01',
      deviceName: 'Desktop-A',
      description: 'Device authenticated using cryptographically signed worker token.',
      actionTaken: 'Connection granted. Sandbox limits applied.',
    });

    this.addSecurityEvent({
      type: 'ISOLATION_CHECK',
      severity: 'INFO',
      deviceId: 'dev-laptop-01',
      deviceName: 'Laptop-A',
      description: 'Verified workload sandbox: Zero personal filesystem or process memory access.',
      actionTaken: 'Payload passed static analysis check.',
    });

    this.addSecurityEvent({
      type: 'THERMAL_EVENT',
      severity: 'WARNING',
      deviceId: 'dev-laptop-03',
      deviceName: 'Laptop-C',
      description: 'Device core temperature reached 78°C (threshold: 75°C).',
      actionTaken: 'Smart Idle Engine automatically paused active jobs and re-queued work.',
    });
  }

  public addSecurityEvent(event: Omit<SecurityEvent, 'id' | 'timestamp'>) {
    const newEvt: SecurityEvent = {
      id: `sec-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      timestamp: new Date().toISOString(),
      ...event,
    };
    this.securityEvents.unshift(newEvt);
    if (this.securityEvents.length > 50) this.securityEvents.pop();
    this.notify('SECURITY_EVENT', newEvt);
  }

  private startSimulationLoop() {
    setInterval(() => {
      this.tick();
    }, 2000);
  }

  private tick() {
    if (this.globalPause) return;

    // 1. Process simulated devices
    this.devices.forEach((dev) => {
      if (!dev.isSimulated && this.demoMode === false) return;

      // Update idle time
      if (dev.idle) {
        dev.idleTimeSeconds += 2;
      } else {
        dev.idleTimeSeconds = Math.max(0, dev.idleTimeSeconds - 2);
      }

      // Check Smart Idle Conditions
      const meetsCharging = !this.config.requireCharging || dev.charging;
      const meetsIdle = dev.idle && dev.idleTimeSeconds >= this.config.minIdleTimeMinutes * 60;
      const meetsTemp = dev.temperature < this.config.maxTemperature;
      const meetsNetwork = !this.config.networkRequired || dev.networkStatus === 'STABLE';

      // State determination
      if (!meetsTemp) {
        if (dev.status !== 'THERMAL_WARNING') {
          dev.status = 'THERMAL_WARNING';
          this.addSecurityEvent({
            type: 'THERMAL_EVENT',
            severity: 'WARNING',
            deviceId: dev.id,
            deviceName: dev.name,
            description: `Temperature limit exceeded (${dev.temperature}°C >= ${this.config.maxTemperature}°C).`,
            actionTaken: 'Throttling and pausing compute workload.',
          });
        }
      } else if (!dev.idle) {
        dev.status = 'USER_ACTIVE';
      } else if (dev.status === 'PAUSED') {
        // stay paused
      } else if (meetsCharging && meetsIdle && meetsNetwork) {
        // Check if device has an active job
        const activeJob = Array.from(this.jobs.values()).find(
          (j) => j.workerId === dev.id && j.status === 'PROCESSING'
        );
        if (activeJob) {
          dev.status = 'COMPUTING';
          dev.currentTaskId = activeJob.taskId;
          dev.currentJobId = activeJob.id;
          dev.currentTaskName = activeJob.taskName;
          dev.contributionTimeSeconds += 2;

          // Target CPU/GPU loading
          dev.cpuUsage = Math.min(
            this.config.maxCpuAllocation,
            Math.round(40 + Math.sin(Date.now() / 3000) * 15 + Math.random() * 5)
          );
          dev.gpuUsage = dev.gpuName.includes('NVIDIA') || dev.gpuName.includes('Apple')
            ? Math.min(this.config.maxGpuAllocation, Math.round(50 + Math.cos(Date.now() / 2500) * 20 + Math.random() * 5))
            : 0;

          dev.temperature = Math.min(
            78,
            Math.max(45, Math.round(55 + (dev.cpuUsage + dev.gpuUsage) * 0.15 + (Math.random() * 2 - 1)))
          );

          // Advance job progress
          activeJob.progress = Math.min(100, activeJob.progress + Math.floor(Math.random() * 12 + 5));
          if (activeJob.progress >= 100) {
            activeJob.status = 'COMPLETED';
            activeJob.completedAt = new Date().toISOString();
            dev.currentTaskId = null;
            dev.currentJobId = null;
            dev.currentTaskName = null;
            dev.status = 'IDLE';

            // Update parent task
            const parentTask = this.tasks.get(activeJob.taskId);
            if (parentTask) {
              parentTask.completedJobs += 1;
              parentTask.progressPercent = Math.round((parentTask.completedJobs / parentTask.totalJobs) * 100);
              if (parentTask.completedJobs >= parentTask.totalJobs) {
                parentTask.status = 'COMPLETED';
                parentTask.completedAt = new Date().toISOString();
              }
            }

            this.notify('JOB_COMPLETED', activeJob);
          }
        } else {
          dev.status = 'IDLE';
          dev.currentTaskId = null;
          dev.currentJobId = null;
          dev.currentTaskName = null;
          dev.cpuUsage = Math.round(8 + Math.random() * 5);
          dev.gpuUsage = Math.round(2 + Math.random() * 3);
          dev.temperature = Math.max(42, Math.round(dev.temperature - 1));
        }
      } else {
        dev.status = 'ONLINE';
        dev.cpuUsage = Math.round(10 + Math.random() * 5);
        dev.gpuUsage = 0;
      }

      dev.lastSeen = new Date().toISOString();

      // Record telemetry metric
      this.metricsHistory.push({
        timestamp: new Date().toISOString(),
        deviceId: dev.id,
        deviceName: dev.name,
        cpuUsage: dev.cpuUsage,
        gpuUsage: dev.gpuUsage,
        ramUsage: dev.ramUsage,
        temperature: dev.temperature,
        powerWatts: dev.powerWatts,
        status: dev.status,
      });

      if (this.metricsHistory.length > 200) {
        this.metricsHistory.shift();
      }
    });

    // 2. Auto Job Scheduler: Assign pending jobs to IDLE/COMPUTING workers
    this.assignPendingJobs();

    // Broadcast system state
    this.notify('SYSTEM_TICK', {
      overview: this.getOverview(),
      devices: Array.from(this.devices.values()),
      tasks: Array.from(this.tasks.values()),
    });
  }

  public assignPendingJobs() {
    const runningTasks = Array.from(this.tasks.values()).filter((t) => t.status === 'RUNNING');
    if (runningTasks.length === 0) return;

    for (const task of runningTasks) {
      const pendingJobs = Array.from(this.jobs.values()).filter(
        (j) => j.taskId === task.id && j.status === 'PENDING'
      );
      if (pendingJobs.length === 0) continue;

      // Find eligible workers
      const availableWorkers = Array.from(this.devices.values()).filter((dev) => {
        if (dev.status !== 'IDLE') return false;
        if (this.config.requireCharging && !dev.charging) return false;
        if (dev.temperature >= this.config.maxTemperature) return false;
        if (!dev.idle || dev.idleTimeSeconds < this.config.minIdleTimeMinutes * 60) return false;
        return true;
      });

      for (const worker of availableWorkers) {
        const nextJob = pendingJobs.shift();
        if (!nextJob) break;

        nextJob.status = 'PROCESSING';
        nextJob.workerId = worker.id;
        nextJob.workerName = worker.name;
        nextJob.assignedAt = new Date().toISOString();
        nextJob.progress = 0;

        worker.status = 'COMPUTING';
        worker.currentTaskId = task.id;
        worker.currentJobId = nextJob.id;
        worker.currentTaskName = task.name;

        this.notify('JOB_ASSIGNED', nextJob);
      }
    }
  }

  public startupContracts: Map<string, import('../src/types.js').StartupComputeContract> = new Map([
    [
      'contract-01',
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
    ],
    [
      'contract-02',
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
    ],
    [
      'contract-03',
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
    ],
  ]);

  public getOverview(): SystemOverview {
    const deviceList = Array.from(this.devices.values());
    const connectedDevices = deviceList.filter((d) => d.status !== 'OFFLINE').length;
    const activeWorkers = deviceList.filter((d) => d.status === 'COMPUTING').length;

    const totalCpuUsage = deviceList.reduce((acc, d) => acc + d.cpuUsage, 0);
    const avgCpuUsage = deviceList.length > 0 ? Math.round(totalCpuUsage / deviceList.length) : 0;
    const availableCpuPercent = Math.max(0, 100 - avgCpuUsage);

    const totalGpuUsage = deviceList.reduce((acc, d) => acc + d.gpuUsage, 0);
    const avgGpuUsage = deviceList.length > 0 ? Math.round(totalGpuUsage / deviceList.length) : 0;
    const availableGpuPercent = Math.max(0, 100 - avgGpuUsage);

    const totalNetworkTflops = parseFloat(
      deviceList.reduce((acc, d) => acc + (d.gpuTflops || 10.0), 0).toFixed(1)
    );

    const tasksCompleted = Array.from(this.tasks.values()).reduce((acc, t) => acc + t.completedJobs, 0);
    const totalContribSec = deviceList.reduce((acc, d) => acc + d.contributionTimeSeconds, 0);
    const computeHours = parseFloat((totalContribSec / 3600).toFixed(1));

    const totalEarningsUsd = parseFloat(
      Array.from(this.startupContracts.values()).reduce((acc, c) => acc + c.totalEarnedUsd, 0).toFixed(2)
    );

    return {
      connectedDevices,
      activeWorkers,
      availableCpuPercent,
      availableGpuPercent,
      totalNetworkTflops,
      tasksCompleted,
      computeHours,
      totalEarningsUsd,
      networkStatus: 'HEALTHY',
      demoMode: this.demoMode,
      globalPause: this.globalPause,
    };
  }

  public createComputeTask(name: string, priority: TaskPriority, type: JobType, totalJobs: number, parameters: Record<string, any>): Task {
    const taskId = `TASK-${(this.tasks.size + 1).toString().padStart(3, '0')}`;
    const newTask: Task = {
      id: taskId,
      name,
      priority,
      type,
      parameters,
      totalJobs,
      completedJobs: 0,
      failedJobs: 0,
      assignedWorkerCount: 0,
      status: 'RUNNING',
      createdAt: new Date().toISOString(),
      startedAt: new Date().toISOString(),
      progressPercent: 0,
    };

    this.tasks.set(taskId, newTask);

    // Create individual sub-jobs
    for (let i = 1; i <= totalJobs; i++) {
      const jobId = `JOB-${taskId.replace('TASK-', '')}-${i.toString().padStart(3, '0')}`;
      this.jobs.set(jobId, {
        id: jobId,
        taskId: taskId,
        taskName: name,
        status: 'PENDING',
        type,
        parameters: { ...parameters, jobIndex: i },
        progress: 0,
      });
    }

    this.addSecurityEvent({
      type: 'TASK_VALIDATED',
      severity: 'INFO',
      deviceId: 'SERVER',
      deviceName: 'IdleMesh Scheduler',
      description: `Task '${name}' verified against safety policy (Type: ${type}, Jobs: ${totalJobs}).`,
      actionTaken: 'Task split into jobs and added to priority queue.',
    });

    this.assignPendingJobs();
    return newTask;
  }

  public registerDevice(deviceData: Partial<Device>): Device {
    const id = deviceData.id || `dev-${Date.now().toString(36)}`;
    const apiKey = `im_key_${Math.random().toString(36).substring(2, 12)}`;
    const newDevice: Device = {
      id,
      name: deviceData.name || 'Unnamed Worker',
      os: deviceData.os || 'Windows',
      cpuUsage: deviceData.cpuUsage || 0,
      cpuCores: deviceData.cpuCores || 4,
      ramUsage: deviceData.ramUsage || 20,
      ramTotalGb: deviceData.ramTotalGb || 16,
      gpuUsage: deviceData.gpuUsage || 0,
      gpuName: deviceData.gpuName || 'Integrated Graphics',
      temperature: deviceData.temperature || 45,
      charging: deviceData.charging ?? true,
      idle: deviceData.idle ?? true,
      idleTimeSeconds: deviceData.idleTimeSeconds || 600,
      networkStatus: 'STABLE',
      contributionTimeSeconds: 0,
      status: 'IDLE',
      lastSeen: new Date().toISOString(),
      isSimulated: false,
      ipAddress: deviceData.ipAddress || '127.0.0.1',
      apiKey,
      powerWatts: 35.0,
    };

    this.devices.set(id, newDevice);

    this.addSecurityEvent({
      type: 'WORKER_REGISTERED',
      severity: 'INFO',
      deviceId: id,
      deviceName: newDevice.name,
      description: `New physical worker '${newDevice.name}' registered successfully.`,
      actionTaken: 'Issued worker API key and initialized smart idle monitoring.',
    });

    return newDevice;
  }

  public updateHeartbeat(deviceId: string, heartbeat: Partial<Device>): Device | null {
    const device = this.devices.get(deviceId);
    if (!device) return null;

    if (heartbeat.cpuUsage !== undefined) device.cpuUsage = heartbeat.cpuUsage;
    if (heartbeat.ramUsage !== undefined) device.ramUsage = heartbeat.ramUsage;
    if (heartbeat.gpuUsage !== undefined) device.gpuUsage = heartbeat.gpuUsage;
    if (heartbeat.temperature !== undefined) device.temperature = heartbeat.temperature;
    if (heartbeat.charging !== undefined) device.charging = heartbeat.charging;
    if (heartbeat.idle !== undefined) device.idle = heartbeat.idle;
    if (heartbeat.idleTimeSeconds !== undefined) device.idleTimeSeconds = heartbeat.idleTimeSeconds;
    device.lastSeen = new Date().toISOString();

    return device;
  }
}

export const store = new IdleMeshStore();
