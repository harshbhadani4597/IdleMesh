# ⚡ IdleMesh — Smart Distributed Computing & AI Platform

> **"Turn Idle Devices Into Intelligent Compute."**

🚀 **Successfully Deployed to GitHub Pages!**  
🌐 **Live GitHub Pages URL**: 👉 **[https://harshbhadani4597.github.io/IdleMesh/](https://harshbhadani4597.github.io/IdleMesh/)**

IdleMesh is a secure, high-performance distributed computing platform that harnesses the unused computational power of personal laptops and desktops strictly when they are **idle**, **plugged into AC power**, **within safe thermal thresholds**, and **online**.

In addition to core scientific matrix calculations and image batch filtering, IdleMesh features **ResumeCraft AI** — an AI-powered resume builder and ATS optimization engine tailored for both **Freshers / Graduates** and **Experienced Professionals**.

---

## 🌐 Live Application & Preview
- 🚀 **Live GitHub Pages Web App**: [https://harshbhadani4597.github.io/IdleMesh/](https://harshbhadani4597.github.io/IdleMesh/)
- 💻 **Local Development**: `http://localhost:3000`

---

## 🔥 Key Features & Innovations

### 1. 🛡️ Smart Idle Engine Safety System
- **Strict Execution Rules**: Computing executes ONLY when:
  - `charging == true` (Connected to AC power)
  - `user_idle == true` (User idle time >= 10 mins)
  - `temperature < 75°C` (Core hardware thermal threshold)
  - `network == true` (Stable WebSocket telemetry)
- **Instant Preemption**: The second keyboard or mouse input is detected, active compute tasks drop to `USER_ACTIVE` in under 1 second.

### 2. ✨ ResumeCraft AI (Powered by Gemini 2.5)
- **Fresher & Experienced Modes**:
  - **Freshers / Graduates**: Focuses on academic projects, hackathons, technical skills, coursework, and high-impact action verbs without requiring years of corporate history.
  - **Experienced Professionals**: Transforms raw experience into quantifiable metrics using Google's **XYZ Formula** (*"Accomplished [X] as measured by [Y], by doing [Z]"*).
- **ATS Score Matching**: Calculates an ATS match score (0-100%) against target Job Descriptions (JD) and highlights missing keywords.
- **One-Click Export**: Download clean `.md` resume files or copy formatted Markdown.

### 3. 💵 Paid Startup Compute Marketplace
- **Monetize Idle Compute**: Node owners can rent their idle GPU/CPU capacity to verified AI, BioTech, and 3D rendering startups on a paid $/hour basis ($0.35 – $0.60 per GPU-hour).
- **Automated Payouts**: Real-time revenue tracking and escrow settlement.

### 4. 📊 GPU & Telemetry Analytics
- **Compute Power Tracking**: Live TFLOPS compute metrics (NVIDIA RTX 4090, RTX 3080, Apple M2 GPU) and dedicated GPU VRAM (GB) allocation graphs.

---

## 🛠️ Technology Stack

- **Frontend**: React 19, TypeScript, Tailwind CSS, Lucide Icons, Recharts
- **Backend & Scheduler**: Node.js, Express, WebSockets (`ws`), In-Memory Persistent Store
- **Compute Worker**: Python 3 Client with `psutil` resource monitoring & `pynvml` GPU tracking
- **AI Engine**: `@google/genai` (Gemini 2.5 Flash) with fallback rule-based optimizer

---

## 🔒 Security Posture

- **Zero Remote Code Execution**: Workers do NOT download or run arbitrary external code. Workloads execute strictly pre-built, whitelisted handlers.
- **Zero File Access**: Tasks operate in isolated memory sandboxes without filesystem access.
- **TLS & HMAC Auth**: Signed worker tokens and encrypted WebSocket channels.

---

## 🚀 Quick Start

### 1. Run Web Dashboard
```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

### 2. Connect a Physical Python Compute Worker
```bash
pip install psutil requests
python worker/idlemesh_worker.py --server http://localhost:3000 --name "My Laptop"
```
