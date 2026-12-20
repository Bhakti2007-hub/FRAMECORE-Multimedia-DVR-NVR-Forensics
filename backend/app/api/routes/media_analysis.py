"""Media stream analysis routes (scheduled for Phase 2/4)."""

from fastapi import APIRouter

from app.core.exceptions import PhaseNotImplementedError

router = APIRouter(prefix="/media", tags=["Media Analysis"])


@router.post("/analyze", summary="Analyze media streams (Phase 2)")
def analyze_media() -> None:
    raise PhaseNotImplementedError("Video stream analysis", "Phase 2")


@router.get("/{recording_id}/metadata", summary="Fetch extracted stream metadata (Phase 2)")
def get_media_metadata(recording_id: str) -> None:
    raise PhaseNotImplementedError(f"Stream metadata lookup for '{recording_id}'", "Phase 2")
