"""System health, database introspection, and honest Phase 1 module status."""

from datetime import datetime, timezone

from sqlalchemy import func, inspect, select, text
from sqlalchemy.orm import Session

from app.config import Settings
from app.core.security import ALLOWED_MEDIA_EXTENSIONS
from app.models import (
    AnomalyFinding,
    EvidenceRecord,
    FrameRecord,
    MediaStream,
    Recording,
    ReportRecord,
    TimelineDiscontinuity,
    VendorAdapter,
)
from app.schemas.health import (
    BinaryToolStatus,
    DatabaseStatus,
    HealthResponse,
    StorageStatus,
)
from app.schemas.overview import ModuleStatusItem, OverviewCounts, OverviewResponse
from app.utils.ffmpeg_check import check_multimedia_binaries

MODULE_ROADMAP: list[ModuleStatusItem] = [
    ModuleStatusItem(
        module_key="foundation",
        code="CORE",
        name="Application Shell, Database & Health API",
        target_phase="Phase 1",
        status="active",
        summary="FastAPI service, 14 SQLAlchemy models, controlled storage layout, Dark Spectrum UI.",
    ),
    ModuleStatusItem(
        module_key="ingestion",
        code="MOD-A",
        name="Multimedia Ingestion & Format Detection",
        target_phase="Phase 2",
        status="planned",
        summary="Validated upload, FFprobe inspection, stream capture, and SHA-256 baseline hashing.",
    ),
    ModuleStatusItem(
        module_key="binary",
        code="MOD-B",
        name="Binary Structure & Container Analysis",
        target_phase="Phase 3",
        status="planned",
        summary="Hex/ASCII viewport, container signatures, header mismatch and malformed-input checks.",
    ),
    ModuleStatusItem(
        module_key="frames",
        code="MOD-C/D",
        name="Video Stream Analysis & Frame Extraction",
        target_phase="Phase 4",
        status="planned",
        summary="Real FFmpeg decoding, timestamped frame extraction, thumbnails, and frame hashes.",
    ),
    ModuleStatusItem(
        module_key="timeline",
        code="MOD-E",
        name="Timeline Reconstruction & Synchronization",
        target_phase="Phase 5",
        status="planned",
        summary="PTS/DTS timeline extraction, gap markers, uncertainty reporting, multi-source compare.",
    ),
    ModuleStatusItem(
        module_key="vendors",
        code="MOD-F",
        name="DVR/NVR Vendor Adapter Framework",
        target_phase="Phase 6",
        status="foundation",
        summary="Abstract BaseVendorAdapter interface and database descriptor seeded; parser pending.",
    ),
    ModuleStatusItem(
        module_key="anomalies",
        code="MOD-G",
        name="Video Anomaly & Structural Analysis",
        target_phase="Phase 7",
        status="planned",
        summary="Explainable black-frame, duplicate-frame, scene-change, and discontinuity rules.",
    ),
    ModuleStatusItem(
        module_key="evidence",
        code="MOD-H/I",
        name="Evidence Integrity & Technical Reporting",
        target_phase="Phase 8",
        status="foundation",
        summary="Evidence, integrity, and report tables ready; manifest verification and exports pending.",
    ),
]


def build_health_response(db: Session, settings: Settings) -> HealthResponse:
    """Gather real database, storage, and external binary status."""
    db_connected = False
    table_count = 0
    dialect_name = db.bind.dialect.name if db.bind is not None else "unknown"

    try:
        db.execute(text("SELECT 1"))
        inspector = inspect(db.bind)
        table_count = len(inspector.get_table_names())
        db_connected = True
    except Exception:
        db_connected = False

    required_subdirs = ["originals", "frames", "thumbnails", "reports", "manifests"]
    storage_ready = settings.storage_dir.exists() and all(
        (settings.storage_dir / sub).exists() for sub in required_subdirs
    )

    binaries = check_multimedia_binaries(settings)
    dependencies = {
        name: BinaryToolStatus(
            available=info.available,
            version=info.version_line,
            source=info.source,
        )
        for name, info in binaries.items()
    }

    overall_status = "healthy" if (db_connected and storage_ready) else "degraded"

    return HealthResponse(
        status=overall_status,
        service=settings.app_name,
        full_title=settings.app_title,
        version=settings.app_version,
        phase=settings.app_phase,
        timestamp=datetime.now(timezone.utc),
        database=DatabaseStatus(
            connected=db_connected,
            dialect=dialect_name,
            table_count=table_count,
        ),
        storage=StorageStatus(
            ready=storage_ready,
            subdirectories=required_subdirs,
            max_upload_size_mb=settings.max_upload_size_mb,
        ),
        dependencies=dependencies,
    )


def build_overview_response(db: Session) -> OverviewResponse:
    """Compute real row counts directly from the relational database."""

    def _count(model: type) -> int:
        return int(db.scalar(select(func.count()).select_from(model)) or 0)

    counts = OverviewCounts(
        recordings=_count(Recording),
        media_streams=_count(MediaStream),
        frames_extracted=_count(FrameRecord),
        timeline_discontinuities=_count(TimelineDiscontinuity),
        anomaly_findings=_count(AnomalyFinding),
        evidence_records=_count(EvidenceRecord),
        reports_generated=_count(ReportRecord),
        vendor_adapters=_count(VendorAdapter),
    )

    return OverviewResponse(
        counts=counts,
        modules=MODULE_ROADMAP,
        supported_extensions=sorted(ALLOWED_MEDIA_EXTENSIONS),
        generated_at=datetime.now(timezone.utc),
    )
