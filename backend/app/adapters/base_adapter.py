"""Abstract base interface for FRAMECORE DVR/NVR vendor adapters."""

from abc import ABC, abstractmethod
from pathlib import Path
from typing import Any


class BaseVendorAdapter(ABC):
    """Contract that every standard or vendor-specific adapter must implement."""

    @abstractmethod
    def detect(self, file_path: Path) -> bool:
        """Return True if the file structure matches this adapter's format."""

    @abstractmethod
    def validate(self, file_path: Path) -> dict[str, Any]:
        """Validate container structure and return structural validation details."""

    @abstractmethod
    def extract_video(self, file_path: Path, output_dir: Path) -> dict[str, Any]:
        """Extract playable video stream(s) into output_dir without altering source."""

    @abstractmethod
    def extract_timestamps(self, file_path: Path) -> list[dict[str, Any]]:
        """Extract available container/stream timestamp entries."""

    @abstractmethod
    def extract_metadata(self, file_path: Path) -> dict[str, Any]:
        """Extract technical metadata dictionary from the source recording."""

    @abstractmethod
    def identify_streams(self, file_path: Path) -> list[dict[str, Any]]:
        """List detected video, audio, and ancillary data streams."""

    @abstractmethod
    def get_vendor(self) -> str:
        """Return the vendor or container family name."""

    @abstractmethod
    def get_format_version(self) -> str:
        """Return the supported format/adapter specification version."""
