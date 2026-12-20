"""Frame extraction and visual examination routes (scheduled for Phase 4)."""

from fastapi import APIRouter

from app.core.exceptions import PhaseNotImplementedError

router = APIRouter(prefix="/frames", tags=["Frame Explorer"])


@router.post("/extract", summary="Extract frames from recording (Phase 4)")
def extract_frames() -> None:
    raise PhaseNotImplementedError("Backend frame extraction", "Phase 4")


@router.get("/{recording_id}", summary="List extracted frames for a recording (Phase 4)")
def list_frames(recording_id: str) -> None:
    raise PhaseNotImplementedError(f"Frame listing for '{recording_id}'", "Phase 4")
