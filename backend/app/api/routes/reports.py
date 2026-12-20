"""Technical reporting routes (scheduled for Phase 8)."""

from fastapi import APIRouter

from app.core.exceptions import PhaseNotImplementedError

router = APIRouter(prefix="/reports", tags=["Technical Reports"])


@router.get("/{report_id}", summary="Retrieve generated forensic report (Phase 8)")
def get_report(report_id: str) -> None:
    raise PhaseNotImplementedError(f"Report generation and retrieval for '{report_id}'", "Phase 8")
