"""
AI Cyber Guardian - FastAPI Backend
Main application entry point
"""
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from contextlib import asynccontextmanager
import asyncio

from routers import attack, logs, detection, defence, dashboard
from core.state import system_state
from core.background_tasks import start_background_tasks, stop_background_tasks

@asynccontextmanager
async def lifespan(app: FastAPI):
    """Manage application lifecycle"""
    # Startup
    print("🚀 Starting AI Cyber Guardian Backend...")
    await start_background_tasks()
    yield
    # Shutdown
    print("🛑 Shutting down AI Cyber Guardian Backend...")
    await stop_background_tasks()

app = FastAPI(
    title="AI Cyber Guardian API",
    description="Smart Attack & Defence Simulator Backend",
    version="1.0.0",
    lifespan=lifespan
)

# CORS Configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, specify exact origins
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(attack.router, prefix="/api/attack", tags=["Attack Simulation"])
app.include_router(logs.router, prefix="/api/logs", tags=["Logs"])
app.include_router(detection.router, prefix="/api/detect", tags=["Threat Detection"])
app.include_router(defence.router, prefix="/api/defence", tags=["Defence System"])
app.include_router(dashboard.router, prefix="/api/dashboard", tags=["Dashboard"])

@app.get("/")
async def root():
    """Root endpoint"""
    return {
        "message": "🛡️ AI Cyber Guardian API",
        "status": "online",
        "version": "1.0.0",
        "docs": "/docs"
    }

@app.get("/api/health")
async def health_check():
    """Health check endpoint"""
    return {
        "status": "healthy",
        "system_status": system_state.system_status,
        "total_attacks": len(system_state.logs),
        "active_threats": len(system_state.active_threats),
        "blocked_ips": len(system_state.blocked_ips)
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
