"""Evidence management, cryptographic integrity, and reporting models."""

from datetime import datetime
from typing import Optional

from sqlalchemy import DateTime, ForeignKey, JSON, String, Text
from sqlalchemy.orm import Mapped, mapped_column

from app.database.base import Base, TimestampMixin


class EvidenceRecord(Base, TimestampMixin):
    """Chain-of-custody evidence record bound to an unaltered original file."""

    __tablename__ = "evidence_records"

    id: Mapped[str] = mapped_column(String(64), primary_key=True)
    recording_id: Mapped[str] = mapped_column(
        ForeignKey("recordings.id", ondelete="CASCADE"),
        nullable=False,
        unique=True,
        index=True,
    )
    original_filename: Mapped[str] = mapped_column(String(255), nullable=False)
    sha256_hash: Mapped[str] = mapped_column(String(64), nullable=False, index=True)
    ingested_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), nullable=False)
    media_format: Mapped[Optional[str]] = mapped_column(String(64))
    source_description: Mapped[Optional[str]] = mapped_column(Text)
    integrity_status: Mapped[str] = mapped_column(
        String(32),
        default="recorded",
        nullable=False,
        index=True,
    )
    manifest_relative_path: Mapped[Optional[str]] = mapped_column(String(512))


class IntegrityRecord(Base, TimestampMixin):
    """Verification audit event comparing current file hash to baseline SHA-256."""

    __tablename__ = "integrity_records"

    id: Mapped[str] = mapped_column(String(64), primary_key=True)
    evidence_id: Mapped[str] = mapped_column(
        ForeignKey("evidence_records.id", ondelete="CASCADE"),
        nullable=False,
        index=True,
    )
    expected_sha256: Mapped[str] = mapped_column(String(64), nullable=False)
    observed_sha256: Mapped[str] = mapped_column(String(64), nullable=False)
    is_match: Mapped[bool] = mapped_column(nullable=False)
    verified_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), nullable=False)
    verification_note: Mapped[Optional[str]] = mapped_column(Text)


class ReportRecord(Base, TimestampMixin):
    """Metadata reference for generated JSON, CSV, or PDF forensic reports."""

    __tablename__ = "report_records"

    id: Mapped[str] = mapped_column(String(64), primary_key=True)
    recording_id: Mapped[Optional[str]] = mapped_column(
        ForeignKey("recordings.id", ondelete="SET NULL"),
        index=True,
    )
    report_type: Mapped[str] = mapped_column(String(64), nullable=False, index=True)
    export_format: Mapped[str] = mapped_column(String(16), nullable=False)
    relative_file_path: Mapped[Optional[str]] = mapped_column(String(512))
    sha256_hash: Mapped[Optional[str]] = mapped_column(String(64))
    summary: Mapped[Optional[dict]] = mapped_column(JSON)
