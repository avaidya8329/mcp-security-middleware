from dataclasses import dataclass


@dataclass(frozen=True)
class Settings:
    """Central location for future backend configuration."""

    service_name: str = "MCP Security Middleware Backend"


settings = Settings()
