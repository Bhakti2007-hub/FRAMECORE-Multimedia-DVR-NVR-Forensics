"""Overview, vendor adapter, and evidence listing schemas."""

from datetime import datetime
from typing import Optional

from pydantic import BaseModel


class ModuleStatusItem(BaseModel):
    """Honest development-phase readiness entry for a core platform module."""

    module_key: str
    code: str
    name: str
    target_phase: str
    status: str  # "active" | "foundation" | "planned"
    summary: str


class OverviewCounts(BaseModel):
    """Real database counts returned on the Overview page."""

    recordings: int
    media_streams: int
    frames_extracted: int
    timeline_discontinuities: int
    anomaly_findings: int
    evidence_records: int
    reports_generated: int
    vendor_adapters: int


class OverviewResponse(BaseModel):
    """Real backend-derived platform summary for GET /api/overview."""

    counts: OverviewCounts
    modules: list[ModuleStatusItem]
    supported_extensions: list[str]
    generated_at: datetime


class VendorAdapterResponse(BaseModel):
    """Public descriptor for a registered vendor adapter."""

    adapter_key: str
    vendor_name: str
    display_name: str
    format_version: str
    supported_extensions: list[str]
    support_status: str
    is_active: bool
    description: str
    limitations: Optional[str] = None


class RecordingSummary(BaseModel):
    """Summary of an ingested recording row."""

    id: str
    original_filename: str
    detected_format: Optional[str] = None
    file_size_bytes: int
    duration_seconds: Optional[float] = None
    video_codec: Optional[str] = None
    audio_codec: Optional[str] = None
    sha256_hash: str
    processing_status: str
    created_at: datetime


class EvidenceSummary(BaseModel):
    """Summary of an evidence vault record."""

    id: str
    recording_id: str
    original_filename: str
    sha256_hash: str
    media_format: Optional[str] = None
    integrity_status: str
    ingested_at: datetime
