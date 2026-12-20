"""Security helpers for handling untrusted filenames and storage paths."""

import re
from pathlib import Path

_SAFE_FILENAME_RE = re.compile(r"[^A-Za-z0-9._-]+")

ALLOWED_MEDIA_EXTENSIONS = frozenset({".mp4", ".avi", ".mkv", ".mov", ".ts", ".mts"})


def sanitize_filename(filename: str) -> str:
    """Strip directory components and unsafe characters from an uploaded filename."""
    basename = Path(filename).name
    cleaned = _SAFE_FILENAME_RE.sub("_", basename).strip("._")
    return cleaned or "unnamed_media"


def resolve_safe_child_path(base_dir: Path, relative_name: str) -> Path:
    """Resolve a path strictly inside base_dir, rejecting path traversal attempts."""
    base_resolved = base_dir.resolve()
    candidate = (base_resolved / relative_name).resolve()
    if base_resolved not in candidate.parents and candidate != base_resolved:
        raise ValueError("Resolved path escapes controlled storage root.")
    return candidate
