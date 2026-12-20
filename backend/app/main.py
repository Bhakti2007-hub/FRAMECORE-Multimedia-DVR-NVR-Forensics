"""FRAMECORE FastAPI Application Entrypoint (Phase 1)."""

import logging
from contextlib import asynccontextmanager
from collections.abc import AsyncGenerator

from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse

from app.api.routes import (
    anomaly_analysis,
    binary_analysis,
    evidence,
    frame_extraction,
    health,
    ingestion,
    media_analysis,
    reports,
    timeline,
    vendor_adapters,
)
from app.config import get_settings
from app.core.exceptions import FramecoreError
from app.core.logging import configure_logging
from app.database.init_db import init_database
from app.database.session import SessionLocal

settings = get_settings()
configure_logging(debug=settings.app_debug)
logger = logging.getLogger(__name__)


@asynccontextmanager
async def lifespan(_app: FastAPI) -> AsyncGenerator[None, None]:
    """Initialize controlled storage directories and relational schema on startup."""
    settings.ensure_storage_directories()
    db = SessionLocal()
    try:
        init_database(db)
    finally:
        db.close()
    logger.info("FRAMECORE backend started (%s)", settings.app_phase)
    yield
    logger.info("FRAMECORE backend shutting down")


app = FastAPI(
    title=settings.app_title,
    version=settings.app_version,
    description=(
        "Independent multimedia-computing and digital-forensics workstation inspired by "
        "SIH26150 (Multi-Vendor DVR/NVR Forensic Analysis Tool). Not an official NTRO product."
    ),
    docs_url="/docs",
    redoc_url="/redoc",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origin_list,
    allow_credentials=False,
    allow_methods=["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allow_headers=["*"],
)


@app.exception_handler(FramecoreError)
async def handle_framecore_error(_request: Request, exc: FramecoreError) -> JSONResponse:
    """Return structured JSON errors without exposing internal paths or tracebacks."""
    return JSONResponse(
        status_code=exc.status_code,
        content={"code": exc.code, "message": exc.message},
    )


@app.get("/", tags=["System & Health"], summary="Service identification")
def root() -> dict[str, str]:
    """Root descriptor for quick service verification."""
    return {
        "service": settings.app_name,
        "title": settings.app_title,
        "version": settings.app_version,
        "phase": settings.app_phase,
        "docs": "/docs",
        "health": "/api/health",
    }


API_PREFIX = "/api"
app.include_router(health.router, prefix=API_PREFIX)
app.include_router(ingestion.router, prefix=API_PREFIX)
app.include_router(media_analysis.router, prefix=API_PREFIX)
app.include_router(binary_analysis.router, prefix=API_PREFIX)
app.include_router(frame_extraction.router, prefix=API_PREFIX)
app.include_router(timeline.router, prefix=API_PREFIX)
app.include_router(vendor_adapters.router, prefix=API_PREFIX)
app.include_router(anomaly_analysis.router, prefix=API_PREFIX)
app.include_router(evidence.router, prefix=API_PREFIX)
app.include_router(reports.router, prefix=API_PREFIX)
