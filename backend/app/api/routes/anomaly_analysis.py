"""Video anomaly analysis routes (scheduled for Phase 7)."""

from fastapi import APIRouter

from app.core.exceptions import PhaseNotImplementedError

router = APIRouter(prefix="/anomalies", tags=["Anomaly Analysis"])


@router.post("/analyze", summary="Run explainable anomaly checks (Phase 7)")
def analyze_anomalies() -> None:
    raise PhaseNotImplementedError("Video anomaly and structural analysis", "Phase 7")


@router.get("/{recording_id}", summary="List anomaly findings for a recording (Phase 7)")
def get_anomalies(recording_id: str) -> None:
    raise PhaseNotImplementedError(f"Anomaly findings lookup for '{recording_id}'", "Phase 7")
