"""External multimedia binary detection utilities (safe subprocess execution)."""

import shutil
import subprocess
from dataclasses import dataclass
from typing import Optional

from app.config import Settings


@dataclass(frozen=True)
class BinaryStatus:
    """Availability and version status of an external multimedia binary."""

    name: str
    available: bool
    version_line: Optional[str]
    source: str  # "env" | "path" | "missing"


def _probe_binary(name: str, configured_path: str, timeout: int = 5) -> BinaryStatus:
    executable: Optional[str] = None
    source = "missing"

    if configured_path:
        found = shutil.which(configured_path)
        if found:
            executable = found
            source = "env"
    else:
        found = shutil.which(name)
        if found:
            executable = found
            source = "path"

    if not executable:
        return BinaryStatus(name=name, available=False, version_line=None, source="missing")

    try:
        result = subprocess.run(
            [executable, "-version"],
            capture_output=True,
            text=True,
            timeout=timeout,
            check=False,
        )
        first_line = (result.stdout or result.stderr).splitlines()
        version_line = first_line[0].strip() if first_line else None
        return BinaryStatus(
            name=name,
            available=result.returncode == 0,
            version_line=version_line,
            source=source,
        )
    except (OSError, subprocess.SubprocessError):
        return BinaryStatus(name=name, available=False, version_line=None, source=source)


def check_multimedia_binaries(settings: Settings) -> dict[str, BinaryStatus]:
    """Check FFmpeg and FFprobe availability without exposing internal paths."""
    return {
        "ffmpeg": _probe_binary("ffmpeg", settings.ffmpeg_path),
        "ffprobe": _probe_binary("ffprobe", settings.ffprobe_path),
    }
