"""
IdleMesh Python FastAPI Backend Reference Server
This FastAPI server provides an alternative Python implementation of the IdleMesh Scheduler API.
"""

from fastapi import FastAPI, HTTPException, WebSocket, WebSocketDisconnect
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional, Dict, Any
import datetime
import uuid

app = FastAPI(
    title="IdleMesh Scheduler API",
    description="Smart Distributed Computing Platform Central API",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# In-Memory DB Models
class DeviceRegister(BaseModel):
    name: str
    os: str
    cpuCores: int
    ramTotalGb: float
    gpuName: str
    charging: bool
    idle: bool
    idleTimeSeconds: float
    temperature: float

class Heartbeat(BaseModel):
    cpuUsage: float
    ramUsage: float
    gpuUsage: float
    temperature: float
    charging: bool
    idle: bool
    idleTimeSeconds: float
    status: str

class TaskCreate(BaseModel):
    name: str
    priority: str = "MEDIUM"
    type: str
    totalJobs: int
    parameters: Optional[Dict[str, Any]] = {}

# In-Memory Stores
devices_db = {}
tasks_db = {}
jobs_db = {}

@app.get("/api/health")
def health():
    return {"status": "ok", "timestamp": datetime.datetime.utcnow().isoformat()}

@app.get("/api/devices")
def list_devices():
    return list(devices_db.values())

@app.post("/api/devices/register")
def register_device(dev: DeviceRegister):
    device_id = f"dev-{uuid.uuid4().hex[:8]}"
    api_key = f"im_key_{uuid.uuid4().hex[:12]}"
    record = {
        "id": device_id,
        "name": dev.name,
        "os": dev.os,
        "cpuCores": dev.cpuCores,
        "ramTotalGb": dev.ramTotalGb,
        "gpuName": dev.gpuName,
        "charging": dev.charging,
        "idle": dev.idle,
        "idleTimeSeconds": dev.idleTimeSeconds,
        "temperature": dev.temperature,
        "status": "IDLE",
        "cpuUsage": 0,
        "gpuUsage": 0,
        "apiKey": api_key,
        "lastSeen": datetime.datetime.utcnow().isoformat()
    }
    devices_db[device_id] = record
    return record

@app.post("/api/devices/{device_id}/heartbeat")
def device_heartbeat(device_id: str, hb: Heartbeat):
    if device_id not in devices_db:
        raise HTTPException(status_code=404, detail="Device not found")
    dev = devices_db[device_id]
    dev.update(hb.dict())
    dev["lastSeen"] = datetime.datetime.utcnow().isoformat()
    return dev

@app.get("/api/tasks")
def list_tasks():
    return list(tasks_db.values())

@app.post("/api/tasks")
def create_task(task: TaskCreate):
    task_id = f"TASK-{len(tasks_db)+1:03d}"
    record = {
        "id": task_id,
        "name": task.name,
        "priority": task.priority,
        "type": task.type,
        "parameters": task.parameters,
        "totalJobs": task.totalJobs,
        "completedJobs": 0,
        "status": "RUNNING",
        "createdAt": datetime.datetime.utcnow().isoformat(),
        "progressPercent": 0
    }
    tasks_db[task_id] = record

    for i in range(1, task.totalJobs + 1):
        job_id = f"JOB-{task_id.replace('TASK-','')}-{i:03d}"
        jobs_db[job_id] = {
            "id": job_id,
            "taskId": task_id,
            "taskName": task.name,
            "type": task.type,
            "status": "PENDING",
            "progress": 0
        }
    return record

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
