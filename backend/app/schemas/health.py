"""Health and dependency status schemas."""

from datetime import datetime
from typing import Optional

from pydantic import BaseModel


class BinaryToolStatus(BaseModel):
    """Availability status of an external processing tool."""

    available: bool
    version: Optional[str] = None
    source: str


class DatabaseStatus(BaseModel):
    """Database connectivity status."""

    connected: bool
    dialect: str
    table_count: int


class StorageStatus(BaseModel):
    """Controlled storage readiness (never reveals absolute filesystem paths)."""

    ready: bool
    subdirectories: list[str]
    max_upload_size_mb: int


class HealthResponse(BaseModel):
    """Response payload for GET /api/health."""

    status: str
    service: str
    full_title: str
    version: str
    phase: str
    timestamp: datetime
    database: DatabaseStatus
    storage: StorageStatus
    dependencies: dict[str, BinaryToolStatus]
