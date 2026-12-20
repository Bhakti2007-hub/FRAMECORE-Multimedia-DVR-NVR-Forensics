"""System processing log model."""

from typing import Optional

from sqlalchemy import ForeignKey, JSON, String, Text
from sqlalchemy.orm import Mapped, mapped_column

from app.database.base import Base, TimestampMixin


class ProcessingLog(Base, TimestampMixin):
    """Audit trail of multimedia processing operations and errors."""

    __tablename__ = "processing_logs"

    id: Mapped[str] = mapped_column(String(64), primary_key=True)
    recording_id: Mapped[Optional[str]] = mapped_column(
        ForeignKey("recordings.id", ondelete="SET NULL"),
        index=True,
    )
    module: Mapped[str] = mapped_column(String(64), nullable=False, index=True)
    action: Mapped[str] = mapped_column(String(128), nullable=False)
    status: Mapped[str] = mapped_column(String(32), nullable=False, index=True)
    message: Mapped[str] = mapped_column(Text, nullable=False)
    details: Mapped[Optional[dict]] = mapped_column(JSON)
