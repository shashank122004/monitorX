import docker
import os

client = docker.from_env()


def get_directory_size(path):
    total_size = 0

    try:
        for dirpath, _, filenames in os.walk(path):
            for filename in filenames:
                file_path = os.path.join(dirpath, filename)

                if os.path.isfile(file_path):
                    total_size += os.path.getsize(file_path)

    except Exception as e:
        print(f"Error calculating size for {path}: {e}")

    return round(total_size / (1024 * 1024), 2)


def get_volume_metrics():
    volumes_data = []

    # Build volume -> container mapping
    volume_usage = {}

    for container in client.containers.list(all=True):
        for mount in container.attrs.get("Mounts", []):
            if mount.get("Type") == "volume":
                volume_name = mount.get("Name")

                if volume_name:
                    volume_usage.setdefault(volume_name, []).append(
                        container.name
                    )

    # Collect volume information
    for volume in client.volumes.list():
        mountpoint = volume.attrs.get("Mountpoint", "")

        volumes_data.append({
            "name": volume.name,
            "mountpoint": mountpoint,
            "size_mb": get_directory_size(mountpoint),
            "used_by": volume_usage.get(volume.name, [])
        })

    return volumes_data