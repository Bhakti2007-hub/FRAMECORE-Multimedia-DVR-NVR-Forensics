"""Timeline reconstruction routes (scheduled for Phase 5)."""

from fastapi import APIRouter

from app.core.exceptions import PhaseNotImplementedError

router = APIRouter(prefix="/timeline", tags=["Timeline Analysis"])


@router.post("/analyze", summary="Reconstruct recording timeline (Phase 5)")
def analyze_timeline() -> None:
    raise PhaseNotImplementedError("Timeline reconstruction", "Phase 5")


@router.get("/{recording_id}", summary="Retrieve timeline events (Phase 5)")
def get_timeline(recording_id: str) -> None:
    raise PhaseNotImplementedError(f"Timeline retrieval for '{recording_id}'", "Phase 5")


@router.post("/compare", summary="Compare multiple recording timelines (Phase 5)")
def compare_timelines() -> None:
    raise PhaseNotImplementedError("Multi-recording timeline comparison", "Phase 5")
