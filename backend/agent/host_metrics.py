import psutil
import time


def get_host_metrics():
    memory = psutil.virtual_memory()
    disk = psutil.disk_usage("/")
    network = psutil.net_io_counters()

    uptime_seconds = int(time.time() - psutil.boot_time())

    return {
        "cpu_percent": psutil.cpu_percent(interval=1),

        "memory": {
            "percent": memory.percent,
            "used_mb": round(memory.used / (1024 * 1024), 2),
            "total_mb": round(memory.total / (1024 * 1024), 2),
            "available_mb": round(memory.available / (1024 * 1024), 2)
        },

        "disk": {
            "percent": disk.percent,
            "used_gb": round(disk.used / (1024 ** 3), 2),
            "total_gb": round(disk.total / (1024 ** 3), 2),
            "free_gb": round(disk.free / (1024 ** 3), 2)
        },

        "network": {
            "bytes_sent": network.bytes_sent,
            "bytes_received": network.bytes_recv
        },

        "uptime_seconds": uptime_seconds
    }