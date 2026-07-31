# MonitorX

MonitorX is a lightweight self-hosted server monitoring platform designed for Docker-based environments. It provides real-time visibility into server health, container performance, storage usage, and Docker volumes through a modern web dashboard.

## Features

### Host Monitoring

* CPU utilization
* Memory usage
* Disk usage
* System uptime
* Network statistics

### Docker Monitoring

* Running container status
* CPU usage per container
* Memory usage per container
* Container health information
* Restart count and runtime details

### Volume Monitoring

* Docker volume discovery
* Volume size tracking
* Storage utilization analysis

### Real-Time Dashboard

* Auto-refresh every 10 seconds
* Interactive charts and graphs
* Responsive design
* Lightweight and fast

---

## Architecture

```text
┌─────────────────┐
│   MonitorX UI   │
│   React + Vite  │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  FastAPI Agent  │
│   Port: 3001    │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ Docker Engine   │
│ Host Metrics    │
│ Volume Metrics  │
└─────────────────┘
```

---

## Tech Stack

### Frontend

* React
* Vite
* Chart.js / Recharts
* Axios

### Backend

* Python
* FastAPI
* psutil
* Docker SDK for Python

### Deployment

* Docker
* Docker Compose

---

## API Endpoints

### Health Check

```http
GET /health
```

Response:

```json
{
  "status": "healthy"
}
```

### Metrics

```http
GET /metrics
```

Response:

```json
{
  "host": {},
  "containers": [],
  "volumes": []
}
```

---

## Docker Deployment

### Backend

```bash
docker pull <your-dockerhub-username>/monitorx-backend:v1
```

### Frontend

```bash
docker pull <your-dockerhub-username>/monitorx-frontend:v1
```

### Docker Compose

```yaml
services:
  monitorx-backend:
    image: <your-dockerhub-username>/monitorx-backend:v1
    ports:
      - "3001:3001"
    volumes:
      - /var/run/docker.sock:/var/run/docker.sock
    pid: host

  monitorx-frontend:
    image: <your-dockerhub-username>/monitorx-frontend:v1
    ports:
      - "3002:80"
```

Start services:

```bash
docker compose up -d
```

---

## Development Setup

### Backend

```bash
cd backend

python -m venv venv

source venv/bin/activate

pip install -r requirements.txt

uvicorn main:app --host 0.0.0.0 --port 3001
```

### Frontend

```bash
cd frontend

npm install

npm run dev
```

---

## Monitoring Metrics

### Host Metrics

* CPU Percentage
* Memory Used
* Memory Available
* Disk Used
* Disk Free
* Network RX/TX

### Container Metrics

* Container Name
* Status
* CPU Usage
* Memory Usage
* Network Usage

### Volume Metrics

* Volume Name
* Mount Point
* Size
* Usage Percentage

---

## Roadmap

* Alerting system
* Email notifications
* Historical metrics storage
* Multi-server monitoring
* User authentication
* Custom dashboards
* Dark mode
* Export metrics to Prometheus

---

## Author

Shashank Shekhar

MonitorX was built as a self-hosted monitoring solution for Docker-based home servers and personal cloud deployments.
