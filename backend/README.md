# MCP Security Middleware Backend

A lightweight FastAPI backend skeleton for the MCP Security Middleware project.

## Run locally

```bash
pip install -r requirements.txt
uvicorn app.main:app --reload
```

Run these commands from the `backend` directory.

## Endpoints

- `GET /` returns the backend service status.
- `POST /chat` accepts `{ "message": "Hello" }` and returns the fixed placeholder response.

The service contains no AI provider, MCP communication, security enforcement, authentication, or database integration.
