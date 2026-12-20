"""Database schema initialization and Phase 1 reference seeding."""

import logging

from sqlalchemy.orm import Session

from app.database.base import Base
from app.database.session import engine
from app.models import VendorAdapter  # noqa: F401 - ensures all models are imported

logger = logging.getLogger(__name__)


def seed_vendor_adapters(db: Session) -> None:
    """Register baseline adapter descriptors without claiming proprietary support."""
    existing = db.get(VendorAdapter, "generic_media")
    if existing is None:
        db.add(
            VendorAdapter(
                adapter_key="generic_media",
                vendor_name="Standard Containers",
                display_name="Generic Standard Media Adapter",
                format_version="1.0-interface",
                supported_extensions=[".mp4", ".avi", ".mkv", ".mov", ".ts", ".mts"],
                support_status="planned_phase_2",
                is_active=True,
                description=(
                    "Modular reference adapter interface backed by FFmpeg/FFprobe for standard "
                    "multimedia container inspection and stream extraction."
                ),
                limitations=(
                    "Phase 1 defines the interface and database descriptor only. Active container "
                    "ingestion and probing are scheduled for Phase 2."
                ),
            )
        )
        db.commit()
        logger.info("Seeded baseline vendor adapter descriptor: generic_media")


def init_database(db: Session) -> None:
    """Create all ORM tables and seed honest baseline metadata."""
    Base.metadata.create_all(bind=engine)
    seed_vendor_adapters(db)
