import docker

client = docker.from_env()

def get_container_metrics():
    containers_data = []

    for container in client.containers.list():
        stats = container.stats(stream=False)

        containers_data.append({
            "name": container.name,
            "status": container.status,
            "image": container.image.tags,
            "memory_mb": round(
                stats["memory_stats"].get("usage", 0) / (1024 * 1024),
                2
            ),
            "cpu_percent": round(
                (stats["cpu_stats"]["cpu_usage"]["total_usage"] /
                 stats["cpu_stats"]["system_cpu_usage"]) * 100, 2
            ) if stats["cpu_stats"]["system_cpu_usage"] > 0 else 0.0,
            "started_at": container.attrs["State"]["StartedAt"],
            "mount": container.attrs['Mounts']
        })

    return containers_data