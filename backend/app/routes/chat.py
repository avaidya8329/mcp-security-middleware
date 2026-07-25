from fastapi import APIRouter

from app.middleware.policy import apply_security_policy
from app.middleware.sanitizer import sanitize_prompt
from app.middleware.validator import validate_prompt
from app.models.chat_models import ChatRequest, ChatResponse
from app.services.ai_service import generate_response

router = APIRouter(tags=["chat"])


@router.post("/chat", response_model=ChatResponse)
def chat(request: ChatRequest) -> ChatResponse:
    prompt = validate_prompt(request.message)
    prompt = sanitize_prompt(prompt)
    prompt = apply_security_policy(prompt)

    response = generate_response(prompt)

    return ChatResponse(response=response)