"""Live agent execution stream (Phase 4: WebSocket / SSE bridge).

Stub endpoint for Phase 1 — will stream Browser-Use agent steps in Phase 3
via Temporal workflow events (search -> route selection -> form fill -> handoff).
"""

from fastapi import APIRouter, WebSocket, WebSocketDisconnect

router = APIRouter(prefix="/api/v1", tags=["agent"])


@router.websocket("/ws/agent/{session_id}")
async def agent_stream(websocket: WebSocket, session_id: str) -> None:
    await websocket.accept()
    try:
        await websocket.send_json({"session_id": session_id, "event": "connected"})
        while True:
            message = await websocket.receive_text()
            await websocket.send_json({"event": "echo", "payload": message})
    except WebSocketDisconnect:
        pass
