"""Health check and system readiness endpoints."""

from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.config import Settings, get_settings
from app.database.session import get_db
from app.schemas.health import HealthResponse
from app.schemas.overview import OverviewResponse
from app.services.system_service import build_health_response, build_overview_response

router = APIRouter(tags=["System & Health"])


@router.get("/health", response_model=HealthResponse, summary="System health & dependency status")
def get_health(
    db: Session = Depends(get_db),
    settings: Settings = Depends(get_settings),
) -> HealthResponse:
    """Return live backend, database, storage, and FFmpeg/FFprobe availability."""
    return build_health_response(db, settings)


@router.get("/overview", response_model=OverviewResponse, summary="Real database overview metrics")
def get_overview(db: Session = Depends(get_db)) -> OverviewResponse:
    """Return actual database row counts and honest module phase statuses."""
    return build_overview_response(db)
