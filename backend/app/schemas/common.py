"""Shared Pydantic schemas."""

from typing import Optional

from pydantic import BaseModel


class ErrorResponse(BaseModel):
    """Consistent error payload returned across API endpoints."""

    code: str
    message: str
    detail: Optional[str] = None
