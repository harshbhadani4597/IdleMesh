# IdleMesh - Smart Distributed Computing Platform

> **"Turn Idle Devices Into Intelligent Compute."**

IdleMesh is a secure, smart distributed computing platform that harnesses the unused computational power of personal laptops and desktops when they are **idle**, **connected to power**, **within safe thermal limits**, and **online**.

---

## ⚡ Core Architecture

```
                    +------------------------------------+
                    |        IdleMesh Web Dashboard      |
                    | (React + TypeScript + Tailwind CSS)|
                    +-----------------+------------------+
                                      |
                                      v
                    +------------------------------------+
                    |       Central Scheduler / API      |
                    |    (Express / Node.js + WebSockets)|
                    +-----------------+------------------+
                                      |
               +----------------------+----------------------+
               |                      |                      |
               v                      v                      v
      +------------------+   +------------------+   +------------------+
      |  Worker A (Mac)  |   | Worker B (Win)   |   | Worker C (Linux) |
      |  Laptop (M2 Max) |   | Desktop (RTX4090)|   | Laptop (ThinkPad)|
      +--------+---------+   +--------+---------+   +--------+---------+
               |                      |                      |
               +----------------------+----------------------+
                                      |
                                      v
                             +------------------+
                             | Aggregated Jobs  |
                             |   & Results DB   |
                             +------------------+
```

---

## 🛠️ Tech Stack

- **Frontend**: React 19, TypeScript, Tailwind CSS, Lucide Icons, Recharts, Motion animations.
- **Backend**: Express.js with WebSockets (`ws`), SQLite/in-memory persistent store, job queue scheduler.
- **Worker Client**: Python script with `psutil` resource & thermal monitoring, safe workload execution, and automated pause on user activity.
- **Alternative Python Backend**: FastAPI server with Uvicorn.

---

## 🛡️ Smart Idle Engine Safety Rules

A worker device participates in task execution **ONLY** when ALL safety criteria pass:

1. `charging === true` (Connected to AC power)
2. `user_idle === true` (User idle duration >= minimum threshold, default: 10 mins)
3. `temperature < max_limit` (Device core temperature < threshold, default: 75°C)
4. `user_enabled === true` (User explicitly toggled compute participation)
5. `network_available === true` (Stable connection)

**Instant User Preemption:** The second mouse or keyboard movement is detected, the worker instantly drops active compute tasks and transitions to `USER_ACTIVE`.

---

## 🚀 Quick Start Guide

### 1. Running the Full-Stack Dashboard Server (Node.js)

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Open http://localhost:3000 in your browser.

---

### 2. Running a Physical Python Compute Worker

```bash
# Navigate to worker folder
cd worker

# Install worker requirements
pip install psutil requests

# Run the worker client
python idlemesh_worker.py --server http://localhost:3000 --name "My Work Laptop"
```

---

### 3. Running the Alternative Python FastAPI Backend

```bash
cd python_backend
pip install -r requirements.txt
python app.py
```

---

## 🔒 Security Posture

- **No Remote Code Execution**: Workers do NOT download or run arbitrary scripts. Workers execute only pre-built, whitelisted task type handlers (`matrix_multiplication`, `image_processing`, `hash_benchmark`, `numerical_integration`, `ml_inference`).
- **Zero File Access**: Workloads operate in-memory on task parameters.
- **Worker Auth**: Each registered device receives a cryptographically generated API key.
- **Immediate Pause Control**: Emergency stop toggle on dashboard and worker CLI.
