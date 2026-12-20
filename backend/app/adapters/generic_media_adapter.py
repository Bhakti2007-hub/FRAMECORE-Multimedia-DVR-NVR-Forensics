"""Generic standard media adapter skeleton (implemented in Phase 2/6)."""

from pathlib import Path
from typing import Any

from app.adapters.base_adapter import BaseVendorAdapter


class GenericMediaAdapter(BaseVendorAdapter):
    """Interface placeholder for standard FFmpeg/FFprobe-compatible containers."""

    SUPPORTED_EXTENSIONS = (".mp4", ".avi", ".mkv", ".mov", ".ts", ".mts")

    def detect(self, file_path: Path) -> bool:
        raise NotImplementedError("Container detection is implemented in Phase 2/6.")

    def validate(self, file_path: Path) -> dict[str, Any]:
        raise NotImplementedError("Container validation is implemented in Phase 2/6.")

    def extract_video(self, file_path: Path, output_dir: Path) -> dict[str, Any]:
        raise NotImplementedError("Stream extraction is implemented in Phase 4/6.")

    def extract_timestamps(self, file_path: Path) -> list[dict[str, Any]]:
        raise NotImplementedError("Timestamp extraction is implemented in Phase 5/6.")

    def extract_metadata(self, file_path: Path) -> dict[str, Any]:
        raise NotImplementedError("Metadata extraction is implemented in Phase 2/6.")

    def identify_streams(self, file_path: Path) -> list[dict[str, Any]]:
        raise NotImplementedError("Stream identification is implemented in Phase 2/6.")

    def get_vendor(self) -> str:
        return "Standard Containers"

    def get_format_version(self) -> str:
        return "1.0-interface"
