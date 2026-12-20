"""Phase 1 API and database foundation tests."""

import sys
from pathlib import Path

from fastapi.testclient import TestClient
from sqlalchemy import inspect

BACKEND_DIR = Path(__file__).resolve().parent.parent
if str(BACKEND_DIR) not in sys.path:
    sys.path.insert(0, str(BACKEND_DIR))

from app.core.security import resolve_safe_child_path, sanitize_filename  # noqa: E402
from app.database.session import engine  # noqa: E402
from app.main import app  # noqa: E402

EXPECTED_TABLES = {
    "recordings",
    "media_streams",
    "ingestion_jobs",
    "media_analyses",
    "frame_records",
    "frame_extraction_jobs",
    "timeline_events",
    "timeline_discontinuities",
    "vendor_adapters",
    "anomaly_findings",
    "evidence_records",
    "integrity_records",
    "processing_logs",
    "report_records",
}


def test_health_endpoint_reports_real_status() -> None:
    with TestClient(app) as client:
        response = client.get("/api/health")
        assert response.status_code == 200
        payload = response.json()
        assert payload["service"] == "FRAMECORE"
        assert payload["database"]["connected"] is True
        assert payload["database"]["table_count"] >= len(EXPECTED_TABLES)
        assert payload["storage"]["ready"] is True
        assert "ffmpeg" in payload["dependencies"]
        assert "ffprobe" in payload["dependencies"]


def test_all_expected_tables_created() -> None:
    with TestClient(app):
        inspector = inspect(engine)
        actual_tables = set(inspector.get_table_names())
        missing = EXPECTED_TABLES - actual_tables
        assert not missing, f"Missing database tables: {sorted(missing)}"


def test_overview_and_vendors_return_real_db_records() -> None:
    with TestClient(app) as client:
        overview = client.get("/api/overview")
        assert overview.status_code == 200
        data = overview.json()
        assert data["counts"]["vendor_adapters"] >= 1
        assert ".mp4" in data["supported_extensions"]

        vendors = client.get("/api/vendors")
        assert vendors.status_code == 200
        keys = [item["adapter_key"] for item in vendors.json()]
        assert "generic_media" in keys


def test_future_phase_endpoints_return_501() -> None:
    with TestClient(app) as client:
        resp = client.post("/api/ingestion/upload")
        assert resp.status_code == 501
        assert resp.json()["code"] == "NOT_IMPLEMENTED_PHASE"

        resp_bin = client.post("/api/binary/inspect")
        assert resp_bin.status_code == 501


def test_filename_sanitization_and_traversal_guard(tmp_path: Path) -> None:
    assert sanitize_filename("../../etc/passwd.mp4") == "passwd.mp4"
    assert sanitize_filename("cam 01; rm -rf.avi") == "cam_01_rm_-rf.avi"

    safe = resolve_safe_child_path(tmp_path, "sample.mp4")
    assert safe.parent == tmp_path.resolve()

    try:
        resolve_safe_child_path(tmp_path, "../escape.mp4")
        raise AssertionError("Expected ValueError for path traversal")
    except ValueError:
        pass
