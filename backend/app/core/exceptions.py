"""Custom application exception hierarchy for FRAMECORE."""


class FramecoreError(Exception):
    """Base exception for all domain errors."""

    def __init__(self, message: str, code: str = "FRAMECORE_ERROR", status_code: int = 500) -> None:
        super().__init__(message)
        self.message = message
        self.code = code
        self.status_code = status_code


class PhaseNotImplementedError(FramecoreError):
    """Raised when an endpoint belongs to a future development phase."""

    def __init__(self, feature: str, phase: str) -> None:
        super().__init__(
            message=f"{feature} is scheduled for {phase} and is not yet active in this build.",
            code="NOT_IMPLEMENTED_PHASE",
            status_code=501,
        )
        self.feature = feature
        self.phase = phase


class ValidationError(FramecoreError):
    """Raised when untrusted input fails validation."""

    def __init__(self, message: str) -> None:
        super().__init__(message=message, code="VALIDATION_ERROR", status_code=400)


class MediaNotFoundError(FramecoreError):
    """Raised when a requested recording or evidence entity is absent."""

    def __init__(self, message: str) -> None:
        super().__init__(message=message, code="NOT_FOUND", status_code=404)
