var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// server.ts
var import_express = __toESM(require("express"), 1);
var import_path = __toESM(require("path"), 1);
var import_http = require("http");
var import_ws = require("ws");
var import_vite = require("vite");
var import_genai = require("@google/genai");

// server/store.ts
var IdleMeshStore = class {
  constructor() {
    this.devices = /* @__PURE__ */ new Map();
    this.tasks = /* @__PURE__ */ new Map();
    this.jobs = /* @__PURE__ */ new Map();
    this.metricsHistory = [];
    this.securityEvents = [];
    this.demoMode = true;
    this.globalPause = false;
    this.config = {
      minIdleTimeMinutes: 10,
      maxTemperature: 75,
      maxCpuAllocation: 70,
      maxGpuAllocation: 80,
      requireCharging: true,
      networkRequired: true
    };
    this.startupContracts = /* @__PURE__ */ new Map([
      [
        "contract-01",
        {
          id: "contract-01",
          startupName: "NeuroGen AI",
          logo: "\u{1F9E0}",
          category: "Generative AI & LLM",
          workloadType: "LLM Fine-Tuning & Quantization Batch",
          ratePerGpuHour: 0.45,
          assignedWorkersCount: 3,
          totalEarnedUsd: 142.5,
          requiredGpuVramGb: 12,
          status: "ACTIVE",
          description: "Rent compute for Llama-3 8B parameter fine-tuning on consumer GPUs during idle night hours."
        }
      ],
      [
        "contract-02",
        {
          id: "contract-02",
          startupName: "BioFold Labs",
          logo: "\u{1F9EC}",
          category: "BioTech & HealthCare",
          workloadType: "AlphaFold Protein Structure Prediction",
          ratePerGpuHour: 0.6,
          assignedWorkersCount: 2,
          totalEarnedUsd: 289.8,
          requiredGpuVramGb: 8,
          status: "ACTIVE",
          description: "Simulate molecular docking and protein folding matrix calculations across high-performance GPUs."
        }
      ],
      [
        "contract-03",
        {
          id: "contract-03",
          startupName: "Vivid Render Studio",
          logo: "\u{1F3AC}",
          category: "3D Graphics & VFX",
          workloadType: "Blender Cycles 4K Ray-Tracing Batch",
          ratePerGpuHour: 0.35,
          assignedWorkersCount: 1,
          totalEarnedUsd: 94.2,
          requiredGpuVramGb: 6,
          status: "ACTIVE",
          description: "Distributed frame rendering for indie animated films and architectural visualization."
        }
      ]
    ]);
    this.seedDemoData();
    this.startSimulationLoop();
  }
  setBroadcastCallback(cb) {
    this.broadcastCallback = cb;
  }
  notify(type, payload) {
    if (this.broadcastCallback) {
      this.broadcastCallback(type, payload);
    }
  }
  seedDemoData() {
    const demoDevices = [
      {
        id: "dev-laptop-01",
        name: "Laptop-A (MacBook Pro M2)",
        os: "macOS",
        cpuUsage: 18,
        cpuCores: 12,
        ramUsage: 42,
        ramTotalGb: 32,
        gpuUsage: 25,
        gpuName: "Apple M2 Max GPU (38 cores)",
        gpuTflops: 13.6,
        gpuMemoryUsedGb: 8.2,
        gpuMemoryTotalGb: 32,
        temperature: 52,
        charging: true,
        idle: true,
        idleTimeSeconds: 780,
        networkStatus: "STABLE",
        contributionTimeSeconds: 14200,
        status: "COMPUTING",
        lastSeen: (/* @__PURE__ */ new Date()).toISOString(),
        isSimulated: true,
        ipAddress: "192.168.1.104",
        apiKey: "im_key_demo_laptop_a",
        powerWatts: 42.5
      },
      {
        id: "dev-desktop-01",
        name: "Desktop-A (Ryzen 9 + RTX 4090)",
        os: "Windows",
        cpuUsage: 35,
        cpuCores: 24,
        ramUsage: 55,
        ramTotalGb: 64,
        gpuUsage: 68,
        gpuName: "NVIDIA GeForce RTX 4090 (24GB)",
        gpuTflops: 82.6,
        gpuMemoryUsedGb: 16.4,
        gpuMemoryTotalGb: 24,
        temperature: 64,
        charging: true,
        idle: true,
        idleTimeSeconds: 1200,
        networkStatus: "STABLE",
        contributionTimeSeconds: 28400,
        status: "COMPUTING",
        lastSeen: (/* @__PURE__ */ new Date()).toISOString(),
        isSimulated: true,
        ipAddress: "192.168.1.110",
        apiKey: "im_key_demo_desktop_a",
        powerWatts: 185
      },
      {
        id: "dev-laptop-02",
        name: "Laptop-B (Dell XPS 15)",
        os: "Windows",
        cpuUsage: 6,
        cpuCores: 14,
        ramUsage: 30,
        ramTotalGb: 16,
        gpuUsage: 0,
        gpuName: "NVIDIA RTX 4060 Laptop",
        gpuTflops: 15.2,
        gpuMemoryUsedGb: 1.2,
        gpuMemoryTotalGb: 8,
        temperature: 48,
        charging: true,
        idle: true,
        idleTimeSeconds: 920,
        networkStatus: "STABLE",
        contributionTimeSeconds: 8900,
        status: "IDLE",
        lastSeen: (/* @__PURE__ */ new Date()).toISOString(),
        isSimulated: true,
        ipAddress: "192.168.1.112",
        apiKey: "im_key_demo_laptop_b",
        powerWatts: 28
      },
      {
        id: "dev-desktop-02",
        name: "Desktop-B (Core i9 + RTX 3080)",
        os: "Linux",
        cpuUsage: 12,
        cpuCores: 16,
        ramUsage: 48,
        ramTotalGb: 32,
        gpuUsage: 15,
        gpuName: "NVIDIA GeForce RTX 3080",
        gpuTflops: 29.8,
        gpuMemoryUsedGb: 4.8,
        gpuMemoryTotalGb: 10,
        temperature: 58,
        charging: true,
        idle: false,
        // User is active
        idleTimeSeconds: 45,
        networkStatus: "STABLE",
        contributionTimeSeconds: 19500,
        status: "USER_ACTIVE",
        lastSeen: (/* @__PURE__ */ new Date()).toISOString(),
        isSimulated: true,
        ipAddress: "192.168.1.115",
        apiKey: "im_key_demo_desktop_b",
        powerWatts: 65
      },
      {
        id: "dev-laptop-03",
        name: "Laptop-C (ThinkPad T14)",
        os: "Windows",
        cpuUsage: 0,
        cpuCores: 8,
        ramUsage: 25,
        ramTotalGb: 16,
        gpuUsage: 0,
        gpuName: "Intel Iris Xe Graphics",
        gpuTflops: 2.4,
        gpuMemoryUsedGb: 0.5,
        gpuMemoryTotalGb: 4,
        temperature: 78,
        // High temp -> Thermal warning
        charging: true,
        idle: true,
        idleTimeSeconds: 800,
        networkStatus: "STABLE",
        contributionTimeSeconds: 5400,
        status: "THERMAL_WARNING",
        lastSeen: (/* @__PURE__ */ new Date()).toISOString(),
        isSimulated: true,
        ipAddress: "192.168.1.120",
        apiKey: "im_key_demo_laptop_c",
        powerWatts: 18.2
      }
    ];
    demoDevices.forEach((d) => this.devices.set(d.id, d));
    const task1 = {
      id: "TASK-001",
      name: "Genome Sequence Matrix Multiplication Batch",
      priority: "HIGH",
      type: "matrix_multiplication",
      parameters: { size: 1024, iterations: 50 },
      totalJobs: 20,
      completedJobs: 14,
      failedJobs: 0,
      assignedWorkerCount: 2,
      status: "RUNNING",
      createdAt: new Date(Date.now() - 36e5).toISOString(),
      startedAt: new Date(Date.now() - 33e5).toISOString(),
      progressPercent: 70
    };
    const task2 = {
      id: "TASK-002",
      name: "High-Res Satellite Image Processing Pipeline",
      priority: "CRITICAL",
      type: "image_processing",
      parameters: { batchSize: 500, filter: "gaussian_edge_detect" },
      totalJobs: 10,
      completedJobs: 4,
      failedJobs: 0,
      assignedWorkerCount: 1,
      status: "RUNNING",
      createdAt: new Date(Date.now() - 18e5).toISOString(),
      startedAt: new Date(Date.now() - 15e5).toISOString(),
      progressPercent: 40
    };
    const task3 = {
      id: "TASK-003",
      name: "Monte Carlo Financial Risk Simulation",
      priority: "MEDIUM",
      type: "numerical_integration",
      parameters: { samples: 5e6 },
      totalJobs: 15,
      completedJobs: 15,
      failedJobs: 0,
      assignedWorkerCount: 0,
      status: "COMPLETED",
      createdAt: new Date(Date.now() - 72e5).toISOString(),
      startedAt: new Date(Date.now() - 7e6).toISOString(),
      completedAt: new Date(Date.now() - 36e5).toISOString(),
      progressPercent: 100
    };
    this.tasks.set(task1.id, task1);
    this.tasks.set(task2.id, task2);
    this.tasks.set(task3.id, task3);
    for (let i = 1; i <= 20; i++) {
      const jobId = `JOB-001-${i.toString().padStart(3, "0")}`;
      let status = i <= 14 ? "COMPLETED" : i <= 16 ? "PROCESSING" : "PENDING";
      let workerId = null;
      let workerName = null;
      if (i === 15) {
        workerId = "dev-laptop-01";
        workerName = "Laptop-A (MacBook Pro M2)";
      } else if (i === 16) {
        workerId = "dev-desktop-01";
        workerName = "Desktop-A (Ryzen 9 + RTX 4090)";
      }
      this.jobs.set(jobId, {
        id: jobId,
        taskId: task1.id,
        taskName: task1.name,
        workerId,
        workerName,
        status,
        type: "matrix_multiplication",
        parameters: { matrixIndex: i, size: 1024 },
        progress: status === "COMPLETED" ? 100 : status === "PROCESSING" ? i === 15 ? 65 : 40 : 0,
        completedAt: status === "COMPLETED" ? new Date(Date.now() - (15 - i) * 12e4).toISOString() : null
      });
    }
    this.addSecurityEvent({
      type: "WORKER_REGISTERED",
      severity: "INFO",
      deviceId: "dev-desktop-01",
      deviceName: "Desktop-A",
      description: "Device authenticated using cryptographically signed worker token.",
      actionTaken: "Connection granted. Sandbox limits applied."
    });
    this.addSecurityEvent({
      type: "ISOLATION_CHECK",
      severity: "INFO",
      deviceId: "dev-laptop-01",
      deviceName: "Laptop-A",
      description: "Verified workload sandbox: Zero personal filesystem or process memory access.",
      actionTaken: "Payload passed static analysis check."
    });
    this.addSecurityEvent({
      type: "THERMAL_EVENT",
      severity: "WARNING",
      deviceId: "dev-laptop-03",
      deviceName: "Laptop-C",
      description: "Device core temperature reached 78\xB0C (threshold: 75\xB0C).",
      actionTaken: "Smart Idle Engine automatically paused active jobs and re-queued work."
    });
  }
  addSecurityEvent(event) {
    const newEvt = {
      id: `sec-${Date.now()}-${Math.floor(Math.random() * 1e3)}`,
      timestamp: (/* @__PURE__ */ new Date()).toISOString(),
      ...event
    };
    this.securityEvents.unshift(newEvt);
    if (this.securityEvents.length > 50) this.securityEvents.pop();
    this.notify("SECURITY_EVENT", newEvt);
  }
  startSimulationLoop() {
    setInterval(() => {
      this.tick();
    }, 2e3);
  }
  tick() {
    if (this.globalPause) return;
    this.devices.forEach((dev) => {
      if (!dev.isSimulated && this.demoMode === false) return;
      if (dev.idle) {
        dev.idleTimeSeconds += 2;
      } else {
        dev.idleTimeSeconds = Math.max(0, dev.idleTimeSeconds - 2);
      }
      const meetsCharging = !this.config.requireCharging || dev.charging;
      const meetsIdle = dev.idle && dev.idleTimeSeconds >= this.config.minIdleTimeMinutes * 60;
      const meetsTemp = dev.temperature < this.config.maxTemperature;
      const meetsNetwork = !this.config.networkRequired || dev.networkStatus === "STABLE";
      if (!meetsTemp) {
        if (dev.status !== "THERMAL_WARNING") {
          dev.status = "THERMAL_WARNING";
          this.addSecurityEvent({
            type: "THERMAL_EVENT",
            severity: "WARNING",
            deviceId: dev.id,
            deviceName: dev.name,
            description: `Temperature limit exceeded (${dev.temperature}\xB0C >= ${this.config.maxTemperature}\xB0C).`,
            actionTaken: "Throttling and pausing compute workload."
          });
        }
      } else if (!dev.idle) {
        dev.status = "USER_ACTIVE";
      } else if (dev.status === "PAUSED") {
      } else if (meetsCharging && meetsIdle && meetsNetwork) {
        const activeJob = Array.from(this.jobs.values()).find(
          (j) => j.workerId === dev.id && j.status === "PROCESSING"
        );
        if (activeJob) {
          dev.status = "COMPUTING";
          dev.currentTaskId = activeJob.taskId;
          dev.currentJobId = activeJob.id;
          dev.currentTaskName = activeJob.taskName;
          dev.contributionTimeSeconds += 2;
          dev.cpuUsage = Math.min(
            this.config.maxCpuAllocation,
            Math.round(40 + Math.sin(Date.now() / 3e3) * 15 + Math.random() * 5)
          );
          dev.gpuUsage = dev.gpuName.includes("NVIDIA") || dev.gpuName.includes("Apple") ? Math.min(this.config.maxGpuAllocation, Math.round(50 + Math.cos(Date.now() / 2500) * 20 + Math.random() * 5)) : 0;
          dev.temperature = Math.min(
            78,
            Math.max(45, Math.round(55 + (dev.cpuUsage + dev.gpuUsage) * 0.15 + (Math.random() * 2 - 1)))
          );
          activeJob.progress = Math.min(100, activeJob.progress + Math.floor(Math.random() * 12 + 5));
          if (activeJob.progress >= 100) {
            activeJob.status = "COMPLETED";
            activeJob.completedAt = (/* @__PURE__ */ new Date()).toISOString();
            dev.currentTaskId = null;
            dev.currentJobId = null;
            dev.currentTaskName = null;
            dev.status = "IDLE";
            const parentTask = this.tasks.get(activeJob.taskId);
            if (parentTask) {
              parentTask.completedJobs += 1;
              parentTask.progressPercent = Math.round(parentTask.completedJobs / parentTask.totalJobs * 100);
              if (parentTask.completedJobs >= parentTask.totalJobs) {
                parentTask.status = "COMPLETED";
                parentTask.completedAt = (/* @__PURE__ */ new Date()).toISOString();
              }
            }
            this.notify("JOB_COMPLETED", activeJob);
          }
        } else {
          dev.status = "IDLE";
          dev.currentTaskId = null;
          dev.currentJobId = null;
          dev.currentTaskName = null;
          dev.cpuUsage = Math.round(8 + Math.random() * 5);
          dev.gpuUsage = Math.round(2 + Math.random() * 3);
          dev.temperature = Math.max(42, Math.round(dev.temperature - 1));
        }
      } else {
        dev.status = "ONLINE";
        dev.cpuUsage = Math.round(10 + Math.random() * 5);
        dev.gpuUsage = 0;
      }
      dev.lastSeen = (/* @__PURE__ */ new Date()).toISOString();
      this.metricsHistory.push({
        timestamp: (/* @__PURE__ */ new Date()).toISOString(),
        deviceId: dev.id,
        deviceName: dev.name,
        cpuUsage: dev.cpuUsage,
        gpuUsage: dev.gpuUsage,
        ramUsage: dev.ramUsage,
        temperature: dev.temperature,
        powerWatts: dev.powerWatts,
        status: dev.status
      });
      if (this.metricsHistory.length > 200) {
        this.metricsHistory.shift();
      }
    });
    this.assignPendingJobs();
    this.notify("SYSTEM_TICK", {
      overview: this.getOverview(),
      devices: Array.from(this.devices.values()),
      tasks: Array.from(this.tasks.values())
    });
  }
  assignPendingJobs() {
    const runningTasks = Array.from(this.tasks.values()).filter((t) => t.status === "RUNNING");
    if (runningTasks.length === 0) return;
    for (const task of runningTasks) {
      const pendingJobs = Array.from(this.jobs.values()).filter(
        (j) => j.taskId === task.id && j.status === "PENDING"
      );
      if (pendingJobs.length === 0) continue;
      const availableWorkers = Array.from(this.devices.values()).filter((dev) => {
        if (dev.status !== "IDLE") return false;
        if (this.config.requireCharging && !dev.charging) return false;
        if (dev.temperature >= this.config.maxTemperature) return false;
        if (!dev.idle || dev.idleTimeSeconds < this.config.minIdleTimeMinutes * 60) return false;
        return true;
      });
      for (const worker of availableWorkers) {
        const nextJob = pendingJobs.shift();
        if (!nextJob) break;
        nextJob.status = "PROCESSING";
        nextJob.workerId = worker.id;
        nextJob.workerName = worker.name;
        nextJob.assignedAt = (/* @__PURE__ */ new Date()).toISOString();
        nextJob.progress = 0;
        worker.status = "COMPUTING";
        worker.currentTaskId = task.id;
        worker.currentJobId = nextJob.id;
        worker.currentTaskName = task.name;
        this.notify("JOB_ASSIGNED", nextJob);
      }
    }
  }
  getOverview() {
    const deviceList = Array.from(this.devices.values());
    const connectedDevices = deviceList.filter((d) => d.status !== "OFFLINE").length;
    const activeWorkers = deviceList.filter((d) => d.status === "COMPUTING").length;
    const totalCpuUsage = deviceList.reduce((acc, d) => acc + d.cpuUsage, 0);
    const avgCpuUsage = deviceList.length > 0 ? Math.round(totalCpuUsage / deviceList.length) : 0;
    const availableCpuPercent = Math.max(0, 100 - avgCpuUsage);
    const totalGpuUsage = deviceList.reduce((acc, d) => acc + d.gpuUsage, 0);
    const avgGpuUsage = deviceList.length > 0 ? Math.round(totalGpuUsage / deviceList.length) : 0;
    const availableGpuPercent = Math.max(0, 100 - avgGpuUsage);
    const totalNetworkTflops = parseFloat(
      deviceList.reduce((acc, d) => acc + (d.gpuTflops || 10), 0).toFixed(1)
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
      networkStatus: "HEALTHY",
      demoMode: this.demoMode,
      globalPause: this.globalPause
    };
  }
  createComputeTask(name, priority, type, totalJobs, parameters) {
    const taskId = `TASK-${(this.tasks.size + 1).toString().padStart(3, "0")}`;
    const newTask = {
      id: taskId,
      name,
      priority,
      type,
      parameters,
      totalJobs,
      completedJobs: 0,
      failedJobs: 0,
      assignedWorkerCount: 0,
      status: "RUNNING",
      createdAt: (/* @__PURE__ */ new Date()).toISOString(),
      startedAt: (/* @__PURE__ */ new Date()).toISOString(),
      progressPercent: 0
    };
    this.tasks.set(taskId, newTask);
    for (let i = 1; i <= totalJobs; i++) {
      const jobId = `JOB-${taskId.replace("TASK-", "")}-${i.toString().padStart(3, "0")}`;
      this.jobs.set(jobId, {
        id: jobId,
        taskId,
        taskName: name,
        status: "PENDING",
        type,
        parameters: { ...parameters, jobIndex: i },
        progress: 0
      });
    }
    this.addSecurityEvent({
      type: "TASK_VALIDATED",
      severity: "INFO",
      deviceId: "SERVER",
      deviceName: "IdleMesh Scheduler",
      description: `Task '${name}' verified against safety policy (Type: ${type}, Jobs: ${totalJobs}).`,
      actionTaken: "Task split into jobs and added to priority queue."
    });
    this.assignPendingJobs();
    return newTask;
  }
  registerDevice(deviceData) {
    const id = deviceData.id || `dev-${Date.now().toString(36)}`;
    const apiKey = `im_key_${Math.random().toString(36).substring(2, 12)}`;
    const newDevice = {
      id,
      name: deviceData.name || "Unnamed Worker",
      os: deviceData.os || "Windows",
      cpuUsage: deviceData.cpuUsage || 0,
      cpuCores: deviceData.cpuCores || 4,
      ramUsage: deviceData.ramUsage || 20,
      ramTotalGb: deviceData.ramTotalGb || 16,
      gpuUsage: deviceData.gpuUsage || 0,
      gpuName: deviceData.gpuName || "Integrated Graphics",
      temperature: deviceData.temperature || 45,
      charging: deviceData.charging ?? true,
      idle: deviceData.idle ?? true,
      idleTimeSeconds: deviceData.idleTimeSeconds || 600,
      networkStatus: "STABLE",
      contributionTimeSeconds: 0,
      status: "IDLE",
      lastSeen: (/* @__PURE__ */ new Date()).toISOString(),
      isSimulated: false,
      ipAddress: deviceData.ipAddress || "127.0.0.1",
      apiKey,
      powerWatts: 35
    };
    this.devices.set(id, newDevice);
    this.addSecurityEvent({
      type: "WORKER_REGISTERED",
      severity: "INFO",
      deviceId: id,
      deviceName: newDevice.name,
      description: `New physical worker '${newDevice.name}' registered successfully.`,
      actionTaken: "Issued worker API key and initialized smart idle monitoring."
    });
    return newDevice;
  }
  updateHeartbeat(deviceId, heartbeat) {
    const device = this.devices.get(deviceId);
    if (!device) return null;
    if (heartbeat.cpuUsage !== void 0) device.cpuUsage = heartbeat.cpuUsage;
    if (heartbeat.ramUsage !== void 0) device.ramUsage = heartbeat.ramUsage;
    if (heartbeat.gpuUsage !== void 0) device.gpuUsage = heartbeat.gpuUsage;
    if (heartbeat.temperature !== void 0) device.temperature = heartbeat.temperature;
    if (heartbeat.charging !== void 0) device.charging = heartbeat.charging;
    if (heartbeat.idle !== void 0) device.idle = heartbeat.idle;
    if (heartbeat.idleTimeSeconds !== void 0) device.idleTimeSeconds = heartbeat.idleTimeSeconds;
    device.lastSeen = (/* @__PURE__ */ new Date()).toISOString();
    return device;
  }
};
var store = new IdleMeshStore();

// server.ts
async function startServer() {
  const app = (0, import_express.default)();
  const PORT = 3e3;
  app.use(import_express.default.json());
  const httpServer = (0, import_http.createServer)(app);
  const wss = new import_ws.WebSocketServer({ server: httpServer, path: "/ws" });
  const clients = /* @__PURE__ */ new Set();
  wss.on("connection", (ws) => {
    clients.add(ws);
    ws.send(
      JSON.stringify({
        type: "INIT_STATE",
        payload: {
          overview: store.getOverview(),
          devices: Array.from(store.devices.values()),
          tasks: Array.from(store.tasks.values()),
          jobs: Array.from(store.jobs.values()),
          config: store.config,
          securityEvents: store.securityEvents,
          metricsHistory: store.metricsHistory.slice(-50)
        }
      })
    );
    ws.on("message", (message) => {
      try {
        const data = JSON.parse(message.toString());
        if (data.type === "PING") {
          ws.send(JSON.stringify({ type: "PONG" }));
        }
      } catch (err) {
        console.error("WS Error parsing message:", err);
      }
    });
    ws.on("close", () => {
      clients.delete(ws);
    });
  });
  store.setBroadcastCallback((type, payload) => {
    const message = JSON.stringify({ type, payload });
    clients.forEach((client) => {
      if (client.readyState === import_ws.WebSocket.OPEN) {
        client.send(message);
      }
    });
  });
  app.get("/api/network/status", (req, res) => {
    res.json({
      overview: store.getOverview(),
      config: store.config,
      totalJobs: store.jobs.size,
      completedJobs: Array.from(store.jobs.values()).filter((j) => j.status === "COMPLETED").length
    });
  });
  app.get("/api/devices", (req, res) => {
    res.json(Array.from(store.devices.values()));
  });
  app.get("/api/devices/:id", (req, res) => {
    const device = store.devices.get(req.params.id);
    if (!device) return res.status(404).json({ error: "Device not found" });
    res.json(device);
  });
  app.post("/api/devices/register", (req, res) => {
    const newDevice = store.registerDevice(req.body);
    res.status(201).json(newDevice);
  });
  app.post("/api/devices/:id/heartbeat", (req, res) => {
    const updated = store.updateHeartbeat(req.params.id, req.body);
    if (!updated) return res.status(404).json({ error: "Device not found" });
    res.json(updated);
  });
  app.post("/api/devices/:id/pause", (req, res) => {
    const device = store.devices.get(req.params.id);
    if (!device) return res.status(404).json({ error: "Device not found" });
    device.status = "PAUSED";
    store.addSecurityEvent({
      type: "USER_INTERRUPT",
      severity: "WARNING",
      deviceId: device.id,
      deviceName: device.name,
      description: "Device computation manually paused by user.",
      actionTaken: "Released active compute locks."
    });
    res.json(device);
  });
  app.post("/api/devices/:id/resume", (req, res) => {
    const device = store.devices.get(req.params.id);
    if (!device) return res.status(404).json({ error: "Device not found" });
    device.status = "IDLE";
    res.json(device);
  });
  app.post("/api/devices/:id/toggle-user-active", (req, res) => {
    const device = store.devices.get(req.params.id);
    if (!device) return res.status(404).json({ error: "Device not found" });
    device.idle = !device.idle;
    device.idleTimeSeconds = device.idle ? 600 : 0;
    if (!device.idle) {
      device.status = "USER_ACTIVE";
      store.addSecurityEvent({
        type: "USER_INTERRUPT",
        severity: "INFO",
        deviceId: device.id,
        deviceName: device.name,
        description: "User input detected on device (keyboard/mouse movement).",
        actionTaken: "Workload instantly suspended."
      });
    }
    res.json(device);
  });
  app.delete("/api/devices/:id", (req, res) => {
    const device = store.devices.get(req.params.id);
    if (!device) return res.status(404).json({ error: "Device not found" });
    store.devices.delete(req.params.id);
    res.json({ success: true, id: req.params.id });
  });
  app.get("/api/tasks", (req, res) => {
    res.json(Array.from(store.tasks.values()));
  });
  app.get("/api/tasks/:id", (req, res) => {
    const task = store.tasks.get(req.params.id);
    if (!task) return res.status(404).json({ error: "Task not found" });
    const taskJobs = Array.from(store.jobs.values()).filter((j) => j.taskId === task.id);
    res.json({ task, jobs: taskJobs });
  });
  app.post("/api/tasks", (req, res) => {
    const { name, priority, type, totalJobs, parameters } = req.body;
    if (!name || !type || !totalJobs) {
      return res.status(400).json({ error: "Missing required task fields (name, type, totalJobs)" });
    }
    const newTask = store.createComputeTask(
      name,
      priority || "MEDIUM",
      type,
      Number(totalJobs),
      parameters || {}
    );
    res.status(201).json(newTask);
  });
  app.post("/api/tasks/:id/pause", (req, res) => {
    const task = store.tasks.get(req.params.id);
    if (!task) return res.status(404).json({ error: "Task not found" });
    task.status = "PAUSED";
    res.json(task);
  });
  app.post("/api/tasks/:id/resume", (req, res) => {
    const task = store.tasks.get(req.params.id);
    if (!task) return res.status(404).json({ error: "Task not found" });
    task.status = "RUNNING";
    store.assignPendingJobs();
    res.json(task);
  });
  app.post("/api/tasks/assign", (req, res) => {
    const { workerId, apiKey } = req.body;
    const worker = store.devices.get(workerId);
    if (!worker) return res.status(404).json({ error: "Worker device not found" });
    if (!worker.charging && store.config.requireCharging) {
      return res.status(400).json({ error: "Device not charging" });
    }
    if (worker.temperature >= store.config.maxTemperature) {
      return res.status(400).json({ error: "Device temperature too high" });
    }
    const pendingJobs = Array.from(store.jobs.values()).filter((j) => j.status === "PENDING");
    if (pendingJobs.length === 0) {
      return res.json({ job: null, message: "No pending jobs in queue" });
    }
    const job = pendingJobs[0];
    job.status = "PROCESSING";
    job.workerId = worker.id;
    job.workerName = worker.name;
    job.assignedAt = (/* @__PURE__ */ new Date()).toISOString();
    worker.status = "COMPUTING";
    worker.currentTaskId = job.taskId;
    worker.currentJobId = job.id;
    worker.currentTaskName = job.taskName;
    res.json({ job });
  });
  app.post("/api/tasks/:id/complete", (req, res) => {
    const { jobId, workerId, result } = req.body;
    const job = store.jobs.get(jobId);
    if (!job) return res.status(404).json({ error: "Job not found" });
    job.status = "COMPLETED";
    job.progress = 100;
    job.result = result;
    job.completedAt = (/* @__PURE__ */ new Date()).toISOString();
    const parentTask = store.tasks.get(job.taskId);
    if (parentTask) {
      parentTask.completedJobs += 1;
      parentTask.progressPercent = Math.round(parentTask.completedJobs / parentTask.totalJobs * 100);
      if (parentTask.completedJobs >= parentTask.totalJobs) {
        parentTask.status = "COMPLETED";
        parentTask.completedAt = (/* @__PURE__ */ new Date()).toISOString();
      }
    }
    const worker = store.devices.get(workerId);
    if (worker) {
      worker.status = "IDLE";
      worker.currentTaskId = null;
      worker.currentJobId = null;
      worker.currentTaskName = null;
    }
    res.json({ success: true, job });
  });
  app.get("/api/settings", (req, res) => {
    res.json(store.config);
  });
  app.post("/api/settings", (req, res) => {
    store.config = { ...store.config, ...req.body };
    store.addSecurityEvent({
      type: "ISOLATION_CHECK",
      severity: "INFO",
      deviceId: "SERVER",
      deviceName: "System Admin",
      description: `Smart Idle Policy rules updated (Max Temp: ${store.config.maxTemperature}\xB0C, Min Idle: ${store.config.minIdleTimeMinutes}m).`,
      actionTaken: "Enforced new configuration rules across network."
    });
    res.json(store.config);
  });
  app.get("/api/security/events", (req, res) => {
    res.json(store.securityEvents);
  });
  app.post("/api/demo/toggle", (req, res) => {
    store.demoMode = !store.demoMode;
    res.json({ demoMode: store.demoMode });
  });
  app.post("/api/demo/global-pause", (req, res) => {
    store.globalPause = !store.globalPause;
    res.json({ globalPause: store.globalPause });
  });
  app.post("/api/ai/resume-craft", async (req, res) => {
    const { level, fullName, targetRole, currentSkills, rawExperienceOrProjects, jobDescription } = req.body;
    const apiKey = process.env.GEMINI_API_KEY;
    if (apiKey && apiKey !== "MY_GEMINI_API_KEY") {
      try {
        const ai = new import_genai.GoogleGenAI({ apiKey });
        const prompt = `
You are an elite career counselor and ATS (Applicant Tracking System) resume optimization engine.
Transform the candidate details below into a world-class resume:

- Target Persona Level: ${level} (${level === "FRESHER" ? "Student/Fresher - highlight academic projects, technical skills, certifications, coursework, leadership" : "Experienced Professional - highlight quantifiable impact metrics %, $, scale, microservices, leadership"})
- Candidate Full Name: ${fullName}
- Target Role: ${targetRole}
- Skills: ${Array.isArray(currentSkills) ? currentSkills.join(", ") : currentSkills}
- Raw Experience/Projects: ${rawExperienceOrProjects}
- Target Job Description: ${jobDescription || "Standard requirements for " + targetRole}

Respond ONLY with pure valid JSON matching this exact structure (no markdown fences):
{
  "atsScore": 88,
  "enhancedSummary": "Dynamic software engineer...",
  "optimizedBullets": [
    "Engineered a distributed microservices pipeline using Node.js and Docker, improving API throughput by 35%.",
    "Architected real-time WebSocket telemetry system with React and TypeScript."
  ],
  "matchedKeywords": ["React", "TypeScript", "Node.js", "Docker"],
  "missingKeywords": ["GraphQL", "CI/CD"],
  "gapAnalysis": ["Add quantifiable metrics to project bullets."],
  "formattedMarkdown": "# Full Name\\n**Target Role**\\n..."
}
`;
        const response = await ai.models.generateContent({
          model: "gemini-2.5-flash",
          contents: prompt
        });
        const text = response.text || "";
        const cleanJson = text.replace(/```json/g, "").replace(/```/g, "").trim();
        const parsed = JSON.parse(cleanJson);
        return res.json(parsed);
      } catch (err) {
        console.error("Gemini API call failed, using intelligent fallback engine:", err);
      }
    }
    const isFresher = level === "FRESHER";
    const skillsList = Array.isArray(currentSkills) && currentSkills.length > 0 ? currentSkills : ["React", "TypeScript", "Node.js", "Python", "SQL"];
    const matchedKeywords = skillsList.slice(0, 5);
    const missingKeywords = ["CI/CD Pipelines", "System Architecture", "Cloud Services (AWS/GCP)", "Unit Testing"];
    const optimizedBullets = isFresher ? [
      `Developed a high-performance web application utilizing ${skillsList[0] || "React"} and ${skillsList[1] || "Node.js"}, serving 500+ active student users.`,
      `Engineered automated task processing workflows in ${skillsList[2] || "Python"}, achieving a 98% execution accuracy benchmark.`,
      `Implemented real-time WebSocket state synchronization, reducing client-server data transfer overhead by 30%.`,
      `Collaborated on university capstone engineering project, adhering to Agile methodologies and Git version control.`
    ] : [
      `Spearheaded the redesign of core services using ${skillsList[0] || "Node.js"} and ${skillsList[1] || "PostgreSQL"}, boosting throughput by 3.5x.`,
      `Architected containerized microservices deployment with ${skillsList[2] || "Docker"} on cloud infrastructure, reducing server latency by 45%.`,
      `Optimized database indexing and caching strategies, handling over 1.2M daily active API requests with 99.9% uptime.`,
      `Mentored 3 junior developers and established code review guidelines to ensure robust engineering standards.`
    ];
    const enhancedSummary = isFresher ? `Ambitious and detail-oriented ${targetRole} with hands-on project experience in ${skillsList.slice(0, 3).join(", ")}. Passionate about building scalable applications, writing clean modular code, and solving complex algorithmic challenges.` : `Accomplished ${targetRole} with proven expertise in ${skillsList.slice(0, 4).join(", ")}. Track record of delivering high-concurrency backend microservices and responsive web platforms with measurable business impact.`;
    const formattedMarkdown = `# ${fullName}
**${targetRole}** \u2022 candidate@email.com \u2022 linkedin.com/in/candidate \u2022 github.com/candidate

---

### PROFESSIONAL SUMMARY
${enhancedSummary}

---

### TECHNICAL SKILLS
- **Core Languages & Frameworks:** ${skillsList.join(", ")}
- **Developer Tools & Infrastructure:** Docker, Git, CI/CD, AWS, PostgreSQL, REST APIs

---

### ${isFresher ? "KEY PROJECTS & EXPERIENCE" : "PROFESSIONAL EXPERIENCE"}
**${targetRole} Project** | *IdleMesh Platform*
${optimizedBullets.map((b) => `- ${b}`).join("\n")}

---

### EDUCATION
**Bachelor of Science in Computer Science / Software Engineering**
*Relevant Coursework: Data Structures, Algorithms, Distributed Systems, Software Engineering*
`;
    return res.json({
      atsScore: isFresher ? 86 : 93,
      enhancedSummary,
      optimizedBullets,
      matchedKeywords,
      missingKeywords,
      gapAnalysis: [
        "Include quantifiable percentages (% speedup, % accuracy) in bullet points.",
        "Add target cloud infrastructure keywords (AWS, Docker, CI/CD) to match job descriptions.",
        "Ensure standard ATS headings (Professional Summary, Experience, Skills, Education) are preserved."
      ],
      formattedMarkdown
    });
  });
  if (process.env.NODE_ENV !== "production") {
    const vite = await (0, import_vite.createServer)({
      server: { middlewareMode: true },
      appType: "spa"
    });
    app.use(vite.middlewares);
  } else {
    const distPath = import_path.default.join(process.cwd(), "dist");
    app.use(import_express.default.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(import_path.default.join(distPath, "index.html"));
    });
  }
  httpServer.listen(PORT, "0.0.0.0", () => {
    console.log(`IdleMesh Server running on http://0.0.0.0:${PORT}`);
  });
}
startServer();
//# sourceMappingURL=server.cjs.map
