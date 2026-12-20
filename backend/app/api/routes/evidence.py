"""Evidence vault routes (real DB listing; verification scheduled for Phase 8)."""

from fastapi import APIRouter, Depends
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.core.exceptions import PhaseNotImplementedError
from app.database.session import get_db
from app.models import EvidenceRecord
from app.schemas.overview import EvidenceSummary

router = APIRouter(prefix="/evidence", tags=["Evidence Vault"])


@router.get("", response_model=list[EvidenceSummary], summary="List evidence records")
def list_evidence(db: Session = Depends(get_db)) -> list[EvidenceSummary]:
    """Return persisted evidence records (empty until Phase 2 ingestion)."""
    rows = db.scalars(select(EvidenceRecord).order_by(EvidenceRecord.ingested_at.desc())).all()
    return [
        EvidenceSummary(
            id=row.id,
            recording_id=row.recording_id,
            original_filename=row.original_filename,
            sha256_hash=row.sha256_hash,
            media_format=row.media_format,
            integrity_status=row.integrity_status,
            ingested_at=row.ingested_at,
        )
        for row in rows
    ]


@router.get("/{evidence_id}", summary="Get evidence manifest details (Phase 8)")
def get_evidence(evidence_id: str) -> None:
    raise PhaseNotImplementedError(f"Evidence manifest inspection for '{evidence_id}'", "Phase 8")


@router.post("/{evidence_id}/verify", summary="Recompute & verify SHA-256 hash (Phase 8)")
def verify_evidence(evidence_id: str) -> None:
    raise PhaseNotImplementedError(f"Cryptographic verification for '{evidence_id}'", "Phase 8")
