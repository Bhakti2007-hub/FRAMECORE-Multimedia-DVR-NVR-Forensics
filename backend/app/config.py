"""Central configuration for FRAMECORE using pydantic-settings."""

from functools import lru_cache
from pathlib import Path
from typing import List

from pydantic import field_validator
from pydantic_settings import BaseSettings, SettingsConfigDict

BACKEND_ROOT = Path(__file__).resolve().parent.parent


class Settings(BaseSettings):
    """Application settings loaded from environment variables or .env file."""

    model_config = SettingsConfigDict(
        env_file=str(BACKEND_ROOT / ".env"),
        env_file_encoding="utf-8",
        extra="ignore",
    )

    app_name: str = "FRAMECORE"
    app_title: str = (
        "FRAMECORE — Inside Multimedia Computing: "
        "A Multi-Vendor DVR/NVR Forensics Platform"
    )
    app_version: str = "0.1.0-phase1"
    app_phase: str = "Phase 1 — Foundation & Interface"
    app_env: str = "development"
    app_debug: bool = False
    api_host: str = "127.0.0.1"
    api_port: int = 8000

    # Database configuration (SQLite default, PostgreSQL compatible)
    database_url: str = f"sqlite:///{(BACKEND_ROOT / 'storage' / 'framecore.db').as_posix()}"

    # Controlled storage directories (never expose absolute paths in public responses)
    storage_root: str = str(BACKEND_ROOT / "storage")
    max_upload_size_mb: int = 500
    processing_timeout_seconds: int = 120

    # Optional explicit binary paths
    ffmpeg_path: str = ""
    ffprobe_path: str = ""

    # CORS origins
    cors_origins: str = "http://localhost:5173,http://127.0.0.1:5173"

    @field_validator("storage_root")
    @classmethod
    def resolve_storage_root(cls, value: str) -> str:
        path = Path(value)
        if not path.is_absolute():
            path = (BACKEND_ROOT / path).resolve()
        return str(path)

    @property
    def cors_origin_list(self) -> List[str]:
        return [origin.strip() for origin in self.cors_origins.split(",") if origin.strip()]

    @property
    def storage_dir(self) -> Path:
        return Path(self.storage_root)

    @property
    def originals_dir(self) -> Path:
        return self.storage_dir / "originals"

    @property
    def frames_dir(self) -> Path:
        return self.storage_dir / "frames"

    @property
    def thumbnails_dir(self) -> Path:
        return self.storage_dir / "thumbnails"

    @property
    def reports_dir(self) -> Path:
        return self.storage_dir / "reports"

    @property
    def manifests_dir(self) -> Path:
        return self.storage_dir / "manifests"

    def ensure_storage_directories(self) -> None:
        """Create controlled storage subdirectories if missing."""
        for directory in (
            self.storage_dir,
            self.originals_dir,
            self.frames_dir,
            self.thumbnails_dir,
            self.reports_dir,
            self.manifests_dir,
        ):
            directory.mkdir(parents=True, exist_ok=True)


@lru_cache(maxsize=1)
def get_settings() -> Settings:
    """Return cached application settings instance."""
    return Settings()
