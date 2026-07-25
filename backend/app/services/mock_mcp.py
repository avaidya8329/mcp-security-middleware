from typing import Any


def execute_tool(tool_name: str, arguments: dict[str, Any]) -> dict[str, Any]:
    """Return a fixed mock result for a future MCP tool boundary."""
    _ = arguments
    return {
        "tool": tool_name,
        "status": "success",
        "output": "Mock MCP response",
    }
