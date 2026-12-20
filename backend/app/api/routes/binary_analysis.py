"""Binary structure and container analysis routes (scheduled for Phase 3)."""

from fastapi import APIRouter

from app.core.exceptions import PhaseNotImplementedError

router = APIRouter(prefix="/binary", tags=["Binary Laboratory"])


@router.post("/inspect", summary="Inspect binary structure & container headers (Phase 3)")
def inspect_binary() -> None:
    raise PhaseNotImplementedError("Binary and container structure inspection", "Phase 3")
