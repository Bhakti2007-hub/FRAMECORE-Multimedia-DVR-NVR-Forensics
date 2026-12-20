"""Recording ingestion routes (real DB listing; upload engine scheduled for Phase 2)."""

from fastapi import APIRouter, Depends
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.core.exceptions import PhaseNotImplementedError
from app.database.session import get_db
from app.models import Recording
from app.schemas.overview import RecordingSummary

router = APIRouter(tags=["Ingestion & Recordings"])


@router.get("/recordings", response_model=list[RecordingSummary], summary="List ingested recordings")
def list_recordings(db: Session = Depends(get_db)) -> list[RecordingSummary]:
    """Return recordings persisted in the database (empty until Phase 2 ingestion)."""
    rows = db.scalars(select(Recording).order_by(Recording.created_at.desc())).all()
    return [
        RecordingSummary(
            id=row.id,
            original_filename=row.original_filename,
            detected_format=row.detected_format,
            file_size_bytes=row.file_size_bytes,
            duration_seconds=row.duration_seconds,
            video_codec=row.video_codec,
            audio_codec=row.audio_codec,
            sha256_hash=row.sha256_hash,
            processing_status=row.processing_status,
            created_at=row.created_at,
        )
        for row in rows
    ]


@router.post("/ingestion/upload", summary="Upload media file (Phase 2)")
def upload_recording() -> None:
    raise PhaseNotImplementedError("Multimedia ingestion and upload", "Phase 2")


@router.get("/ingestion/{recording_id}", summary="Get ingestion details (Phase 2)")
def get_ingestion_record(recording_id: str) -> None:
    raise PhaseNotImplementedError(f"Ingestion inspection for '{recording_id}'", "Phase 2")
