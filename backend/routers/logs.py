"""
Logs Router
"""
from fastapi import APIRouter, WebSocket, WebSocketDisconnect
from typing import List, Optional
import asyncio
import json

from core.state import system_state

router = APIRouter()

# WebSocket connection manager
class ConnectionManager:
    def __init__(self):
        self.active_connections: List[WebSocket] = []

    async def connect(self, websocket: WebSocket):
        await websocket.accept()
        self.active_connections.append(websocket)

    def disconnect(self, websocket: WebSocket):
        self.active_connections.remove(websocket)

    async def broadcast(self, message: dict):
        for connection in self.active_connections:
            try:
                await connection.send_json(message)
            except:
                pass

manager = ConnectionManager()

@router.get("/")
async def get_all_logs():
    """Get all logs"""
    return {
        "total": len(system_state.logs),
        "logs": [log.to_dict() for log in system_state.logs]
    }

@router.get("/recent")
async def get_recent_logs(limit: int = 10):
    """Get recent logs"""
    recent = system_state.logs[-limit:] if len(system_state.logs) >= limit else system_state.logs
    return {
        "total": len(recent),
        "logs": [log.to_dict() for log in reversed(recent)]
    }

@router.get("/filter")
async def filter_logs(
    attack_type: Optional[str] = None,
    severity: Optional[str] = None,
    ip_address: Optional[str] = None,
    limit: int = 50
):
    """Filter logs by criteria"""
    filtered = system_state.logs
    
    if attack_type:
        filtered = [log for log in filtered if log.attack_type == attack_type]
    
    if severity:
        filtered = [log for log in filtered if log.severity == severity]
    
    if ip_address:
        filtered = [log for log in filtered if log.ip_address == ip_address]
    
    # Get last N logs
    filtered = filtered[-limit:] if len(filtered) >= limit else filtered
    
    return {
        "total": len(filtered),
        "filters": {
            "attack_type": attack_type,
            "severity": severity,
            "ip_address": ip_address
        },
        "logs": [log.to_dict() for log in reversed(filtered)]
    }

@router.get("/by-type/{attack_type}")
async def get_logs_by_type(attack_type: str, limit: int = 20):
    """Get logs by attack type"""
    filtered = [log for log in system_state.logs if log.attack_type == attack_type]
    filtered = filtered[-limit:] if len(filtered) >= limit else filtered
    
    return {
        "attack_type": attack_type,
        "total": len(filtered),
        "logs": [log.to_dict() for log in reversed(filtered)]
    }

@router.get("/by-severity/{severity}")
async def get_logs_by_severity(severity: str, limit: int = 20):
    """Get logs by severity"""
    filtered = [log for log in system_state.logs if log.severity == severity]
    filtered = filtered[-limit:] if len(filtered) >= limit else filtered
    
    return {
        "severity": severity,
        "total": len(filtered),
        "logs": [log.to_dict() for log in reversed(filtered)]
    }

@router.delete("/clear")
async def clear_logs():
    """Clear all logs"""
    count = len(system_state.logs)
    system_state.logs.clear()
    
    return {
        "success": True,
        "message": f"Cleared {count} logs",
        "cleared_count": count
    }

@router.websocket("/ws")
async def websocket_logs(websocket: WebSocket):
    """WebSocket endpoint for real-time log streaming"""
    await manager.connect(websocket)
    
    try:
        # Send initial logs
        await websocket.send_json({
            "type": "initial",
            "logs": [log.to_dict() for log in system_state.logs[-20:]]
        })
        
        # Keep connection alive and send new logs
        last_log_count = len(system_state.logs)
        
        while True:
            await asyncio.sleep(0.5)  # Check every 500ms
            
            current_log_count = len(system_state.logs)
            
            if current_log_count > last_log_count:
                # New logs available
                new_logs = system_state.logs[last_log_count:]
                
                for log in new_logs:
                    await websocket.send_json({
                        "type": "new_log",
                        "log": log.to_dict()
                    })
                
                last_log_count = current_log_count
            
            # Also send periodic stats
            if current_log_count % 10 == 0:
                await websocket.send_json({
                    "type": "stats",
                    "stats": system_state.get_stats()
                })
    
    except WebSocketDisconnect:
        manager.disconnect(websocket)
    except Exception as e:
        print(f"WebSocket error: {e}")
        manager.disconnect(websocket)

@router.get("/stats")
async def get_log_stats():
    """Get log statistics"""
    attack_types = {}
    severities = {}
    
    for log in system_state.logs:
        # Count by attack type
        attack_types[log.attack_type] = attack_types.get(log.attack_type, 0) + 1
        
        # Count by severity
        severities[log.severity] = severities.get(log.severity, 0) + 1
    
    return {
        "total_logs": len(system_state.logs),
        "by_attack_type": attack_types,
        "by_severity": severities
    }
