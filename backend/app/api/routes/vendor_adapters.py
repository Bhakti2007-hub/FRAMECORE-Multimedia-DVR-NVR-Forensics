"""Vendor adapter registry routes."""

from fastapi import APIRouter, Depends
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.database.session import get_db
from app.models import VendorAdapter
from app.schemas.overview import VendorAdapterResponse

router = APIRouter(prefix="/vendors", tags=["Vendor Registry"])


@router.get("", response_model=list[VendorAdapterResponse], summary="List registered vendor adapters")
def list_vendors(db: Session = Depends(get_db)) -> list[VendorAdapterResponse]:
    """Return real vendor adapter descriptors registered in the database."""
    rows = db.scalars(select(VendorAdapter).order_by(VendorAdapter.adapter_key.asc())).all()
    return [
        VendorAdapterResponse(
            adapter_key=row.adapter_key,
            vendor_name=row.vendor_name,
            display_name=row.display_name,
            format_version=row.format_version,
            supported_extensions=row.supported_extensions or [],
            support_status=row.support_status,
            is_active=row.is_active,
            description=row.description,
            limitations=row.limitations,
        )
        for row in rows
    ]
