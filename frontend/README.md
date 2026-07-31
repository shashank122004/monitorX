# MonitorX Dashboard

A dark-themed, glassmorphism React dashboard for the MonitorX server monitoring backend.

## Setup

```bash
npm install
npm run dev
```

The app expects a FastAPI backend at `http://localhost:3001` exposing:

- `GET /`
- `GET /health`
- `GET /metrics`

## Features

- Auto-refreshes `/metrics` every 10 seconds (no page reload)
- Keeps the last 60 samples for live Recharts graphs (~10 minutes of history)
- Shows OFFLINE state with a "Waiting for server..." banner if the backend is unreachable, while keeping the last known metrics on screen
- CPU (circular gauge), Memory & Disk (progress bars), Network, Uptime overview cards
- Docker container cards (color-coded by health/status) and a sortable volumes table
- Server summary panel with overall health (ONLINE / WARNING / CRITICAL / OFFLINE)
- Fully responsive: desktop multi-column, tablet 2-column, mobile single-column
- 100% offline-capable after `npm install` — no CDN dependencies

## Structure

See `src/components`, `src/hooks/useMetrics.js`, `src/services/api.js`, and `src/utils` for the implementation.

## Expected `/metrics` shape

The dashboard reads flexible key names (e.g. `host.cpu_percent` or `host.cpu`), but the ideal shape is:

```json
{
  "host": {
    "cpu_percent": 42,
    "memory_percent": 55,
    "memory": { "used": 4294967296, "total": 8589934592 },
    "disk_percent": 61,
    "disk": { "used": 120000000000, "free": 80000000000, "total": 200000000000 },
    "network": { "bytes_sent": 102400, "bytes_recv": 204800 },
    "uptime_seconds": 375120
  },
  "containers": [
    {
      "name": "web",
      "image": "nginx:latest",
      "status": "running",
      "health": "healthy",
      "cpu_percent": 3.2,
      "memory_mb": 128,
      "restart_count": 0,
      "started_at": "2026-07-25T10:00:00Z"
    }
  ],
  "volumes": [
    { "name": "db_data", "mount_path": "/var/lib/postgresql/data", "size_mb": 512, "used_by": "postgres" }
  ]
}
```
