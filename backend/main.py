from unittest import result

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from agent.host_metrics import get_host_metrics
from agent.docker_metrics import get_container_metrics
from agent.volume_metrics import get_volume_metrics
from agent.server_health import get_server_health

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",  # React/Vite frontend
        "http://10.126.208.232:3002", # Air 1
        "http://192.168.1.3:3002" #ethernet
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def root():
    return {
        "service": "MonitorX Agent",
        "status": "running"
    }


@app.get("/metrics")
def metrics():
    return {
        "host": get_host_metrics(),
        "containers": get_container_metrics(),
        "volumes": get_volume_metrics()
    }


@app.get("/health")
def health():
    return {
        "status": "healthy"
    }

@app.get("/esp8266")
def esp8266():
    return {
        "status" : get_server_health(),
        "cpu_health": get_host_metrics()["cpu_percent"]
    }