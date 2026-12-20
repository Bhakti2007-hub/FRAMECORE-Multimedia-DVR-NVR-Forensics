"""Recording, stream, and ingestion job relational models."""

from datetime import datetime
from typing import Optional

from sqlalchemy import (
    BigInteger,
    DateTime,
    Float,
    ForeignKey,
    Integer,
    JSON,
    String,
    Text,
)
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.database.base import Base, TimestampMixin


class Recording(Base, TimestampMixin):
    """Master record for an ingested multimedia recording."""

    __tablename__ = "recordings"

    id: Mapped[str] = mapped_column(String(64), primary_key=True)
    original_filename: Mapped[str] = mapped_column(String(255), nullable=False)
    stored_relative_path: Mapped[str] = mapped_column(String(512), nullable=False, unique=True)
    detected_format: Mapped[Optional[str]] = mapped_column(String(64), index=True)
    declared_extension: Mapped[Optional[str]] = mapped_column(String(16))
    mime_type: Mapped[Optional[str]] = mapped_column(String(128))
    file_size_bytes: Mapped[int] = mapped_column(BigInteger, nullable=False)
    duration_seconds: Mapped[Optional[float]] = mapped_column(Float)
    video_codec: Mapped[Optional[str]] = mapped_column(String(64))
    audio_codec: Mapped[Optional[str]] = mapped_column(String(64))
    width: Mapped[Optional[int]] = mapped_column(Integer)
    height: Mapped[Optional[int]] = mapped_column(Integer)
    frame_rate: Mapped[Optional[float]] = mapped_column(Float)
    stream_count: Mapped[int] = mapped_column(Integer, default=0, nullable=False)
    start_timestamp: Mapped[Optional[datetime]] = mapped_column(DateTime(timezone=True))
    end_timestamp: Mapped[Optional[datetime]] = mapped_column(DateTime(timezone=True))
    sha256_hash: Mapped[str] = mapped_column(String(64), nullable=False, index=True)
    processing_status: Mapped[str] = mapped_column(
        String(32),
        default="ingested",
        nullable=False,
        index=True,
    )
    source_description: Mapped[Optional[str]] = mapped_column(Text)
    vendor_adapter_key: Mapped[Optional[str]] = mapped_column(String(64), index=True)

    streams: Mapped[list["MediaStream"]] = relationship(
        back_populates="recording",
        cascade="all, delete-orphan",
    )
    ingestion_jobs: Mapped[list["IngestionJob"]] = relationship(
        back_populates="recording",
        cascade="all, delete-orphan",
    )


class MediaStream(Base, TimestampMixin):
    """Individual video, audio, or metadata stream inside a recording."""

    __tablename__ = "media_streams"

    id: Mapped[str] = mapped_column(String(64), primary_key=True)
    recording_id: Mapped[str] = mapped_column(
        ForeignKey("recordings.id", ondelete="CASCADE"),
        nullable=False,
        index=True,
    )
    stream_index: Mapped[int] = mapped_column(Integer, nullable=False)
    codec_type: Mapped[str] = mapped_column(String(32), nullable=False, index=True)
    codec_name: Mapped[Optional[str]] = mapped_column(String(64))
    codec_long_name: Mapped[Optional[str]] = mapped_column(String(255))
    profile: Mapped[Optional[str]] = mapped_column(String(64))
    width: Mapped[Optional[int]] = mapped_column(Integer)
    height: Mapped[Optional[int]] = mapped_column(Integer)
    frame_rate: Mapped[Optional[float]] = mapped_column(Float)
    sample_rate: Mapped[Optional[int]] = mapped_column(Integer)
    channels: Mapped[Optional[int]] = mapped_column(Integer)
    bit_rate: Mapped[Optional[int]] = mapped_column(BigInteger)
    duration_seconds: Mapped[Optional[float]] = mapped_column(Float)
    time_base: Mapped[Optional[str]] = mapped_column(String(32))
    raw_metadata: Mapped[Optional[dict]] = mapped_column(JSON)

    recording: Mapped["Recording"] = relationship(back_populates="streams")


class IngestionJob(Base, TimestampMixin):
    """Tracks validation, probing, and hashing state for an ingestion run."""

    __tablename__ = "ingestion_jobs"

    id: Mapped[str] = mapped_column(String(64), primary_key=True)
    recording_id: Mapped[Optional[str]] = mapped_column(
        ForeignKey("recordings.id", ondelete="SET NULL"),
        index=True,
    )
    original_filename: Mapped[str] = mapped_column(String(255), nullable=False)
    status: Mapped[str] = mapped_column(String(32), default="pending", nullable=False, index=True)
    error_message: Mapped[Optional[str]] = mapped_column(Text)
    started_at: Mapped[Optional[datetime]] = mapped_column(DateTime(timezone=True))
    completed_at: Mapped[Optional[datetime]] = mapped_column(DateTime(timezone=True))
    details: Mapped[Optional[dict]] = mapped_column(JSON)

    recording: Mapped[Optional["Recording"]] = relationship(back_populates="ingestion_jobs")
