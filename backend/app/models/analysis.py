"""Media analysis, frame extraction, timeline, vendor, and anomaly models."""

from datetime import datetime
from typing import Optional

from sqlalchemy import (
    Boolean,
    DateTime,
    Float,
    ForeignKey,
    Integer,
    JSON,
    String,
    Text,
)
from sqlalchemy.orm import Mapped, mapped_column

from app.database.base import Base, TimestampMixin


class MediaAnalysis(Base, TimestampMixin):
    """Structured analysis result produced by container or stream engines."""

    __tablename__ = "media_analyses"

    id: Mapped[str] = mapped_column(String(64), primary_key=True)
    recording_id: Mapped[str] = mapped_column(
        ForeignKey("recordings.id", ondelete="CASCADE"),
        nullable=False,
        index=True,
    )
    analysis_type: Mapped[str] = mapped_column(String(64), nullable=False, index=True)
    engine_name: Mapped[str] = mapped_column(String(64), nullable=False)
    engine_version: Mapped[Optional[str]] = mapped_column(String(32))
    status: Mapped[str] = mapped_column(String(32), default="completed", nullable=False)
    summary: Mapped[Optional[dict]] = mapped_column(JSON)
    raw_output: Mapped[Optional[dict]] = mapped_column(JSON)
    error_message: Mapped[Optional[str]] = mapped_column(Text)


class FrameExtractionJob(Base, TimestampMixin):
    """Tracks a frame extraction run requested for a recording."""

    __tablename__ = "frame_extraction_jobs"

    id: Mapped[str] = mapped_column(String(64), primary_key=True)
    recording_id: Mapped[str] = mapped_column(
        ForeignKey("recordings.id", ondelete="CASCADE"),
        nullable=False,
        index=True,
    )
    mode: Mapped[str] = mapped_column(String(32), nullable=False)
    interval_seconds: Mapped[Optional[float]] = mapped_column(Float)
    target_timestamp_seconds: Mapped[Optional[float]] = mapped_column(Float)
    status: Mapped[str] = mapped_column(String(32), default="pending", nullable=False)
    extracted_count: Mapped[int] = mapped_column(Integer, default=0, nullable=False)
    error_message: Mapped[Optional[str]] = mapped_column(Text)


class FrameRecord(Base, TimestampMixin):
    """Extracted video frame metadata and integrity hash."""

    __tablename__ = "frame_records"

    id: Mapped[str] = mapped_column(String(64), primary_key=True)
    recording_id: Mapped[str] = mapped_column(
        ForeignKey("recordings.id", ondelete="CASCADE"),
        nullable=False,
        index=True,
    )
    extraction_job_id: Mapped[Optional[str]] = mapped_column(
        ForeignKey("frame_extraction_jobs.id", ondelete="SET NULL"),
        index=True,
    )
    frame_index: Mapped[Optional[int]] = mapped_column(Integer)
    timestamp_seconds: Mapped[Optional[float]] = mapped_column(Float, index=True)
    relative_file_path: Mapped[str] = mapped_column(String(512), nullable=False)
    thumbnail_relative_path: Mapped[Optional[str]] = mapped_column(String(512))
    width: Mapped[Optional[int]] = mapped_column(Integer)
    height: Mapped[Optional[int]] = mapped_column(Integer)
    sha256_hash: Mapped[str] = mapped_column(String(64), nullable=False)
    frame_metadata: Mapped[Optional[dict]] = mapped_column(JSON)


class TimelineEvent(Base, TimestampMixin):
    """Observed timestamp event extracted from container or stream timing."""

    __tablename__ = "timeline_events"

    id: Mapped[str] = mapped_column(String(64), primary_key=True)
    recording_id: Mapped[str] = mapped_column(
        ForeignKey("recordings.id", ondelete="CASCADE"),
        nullable=False,
        index=True,
    )
    event_type: Mapped[str] = mapped_column(String(64), nullable=False, index=True)
    pts_seconds: Mapped[Optional[float]] = mapped_column(Float, index=True)
    dts_seconds: Mapped[Optional[float]] = mapped_column(Float)
    wall_clock_time: Mapped[Optional[datetime]] = mapped_column(DateTime(timezone=True))
    uncertainty_note: Mapped[Optional[str]] = mapped_column(Text)
    details: Mapped[Optional[dict]] = mapped_column(JSON)


class TimelineDiscontinuity(Base, TimestampMixin):
    """Gap or non-monotonic timestamp irregularity observed on a recording timeline."""

    __tablename__ = "timeline_discontinuities"

    id: Mapped[str] = mapped_column(String(64), primary_key=True)
    recording_id: Mapped[str] = mapped_column(
        ForeignKey("recordings.id", ondelete="CASCADE"),
        nullable=False,
        index=True,
    )
    discontinuity_type: Mapped[str] = mapped_column(String(64), nullable=False, index=True)
    start_timestamp_seconds: Mapped[Optional[float]] = mapped_column(Float)
    end_timestamp_seconds: Mapped[Optional[float]] = mapped_column(Float)
    gap_duration_seconds: Mapped[Optional[float]] = mapped_column(Float)
    detection_method: Mapped[str] = mapped_column(String(128), nullable=False)
    explanation: Mapped[str] = mapped_column(Text, nullable=False)


class VendorAdapter(Base, TimestampMixin):
    """Catalog of registered multimedia and DVR/NVR vendor adapters."""

    __tablename__ = "vendor_adapters"

    adapter_key: Mapped[str] = mapped_column(String(64), primary_key=True)
    vendor_name: Mapped[str] = mapped_column(String(128), nullable=False)
    display_name: Mapped[str] = mapped_column(String(128), nullable=False)
    format_version: Mapped[str] = mapped_column(String(32), nullable=False)
    supported_extensions: Mapped[list] = mapped_column(JSON, nullable=False, default=list)
    support_status: Mapped[str] = mapped_column(String(32), nullable=False, index=True)
    is_active: Mapped[bool] = mapped_column(Boolean, default=True, nullable=False)
    description: Mapped[str] = mapped_column(Text, nullable=False)
    limitations: Mapped[Optional[str]] = mapped_column(Text)


class AnomalyFinding(Base, TimestampMixin):
    """Explainable technical anomaly observation (never framed as proof of tampering)."""

    __tablename__ = "anomaly_findings"

    id: Mapped[str] = mapped_column(String(64), primary_key=True)
    recording_id: Mapped[str] = mapped_column(
        ForeignKey("recordings.id", ondelete="CASCADE"),
        nullable=False,
        index=True,
    )
    category: Mapped[str] = mapped_column(String(64), nullable=False, index=True)
    timestamp_seconds: Mapped[Optional[float]] = mapped_column(Float)
    frame_index: Mapped[Optional[int]] = mapped_column(Integer)
    detection_method: Mapped[str] = mapped_column(String(128), nullable=False)
    observed_evidence: Mapped[Optional[dict]] = mapped_column(JSON)
    severity: Mapped[str] = mapped_column(String(32), nullable=False, index=True)
    explanation: Mapped[str] = mapped_column(Text, nullable=False)
    limitation_statement: Mapped[str] = mapped_column(Text, nullable=False)
