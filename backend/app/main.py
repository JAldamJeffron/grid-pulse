from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import os

from app.routers import projects, predictor, chatbot, simulator

app = FastAPI(
    title="GridPulse API",
    version="1.0.0",
    description="A dynamic project-simulation and predictive web application for POWERGRID infrastructure projects.",
    docs_url="/docs",
    redoc_url="/redoc",
    openapi_url="/openapi.json"
)

# Setup CORS
allowed_origins = [
    origin.strip()
    for origin in os.getenv(
        "CORS_ORIGINS",
        "http://localhost:5173,https://gridpulse-webapp.netlify.app"
    ).split(",")
    if origin.strip()
]
app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include Routers with versioning
app.include_router(projects.router, prefix="/api/v1")
app.include_router(predictor.router, prefix="/api/v1")
app.include_router(chatbot.router, prefix="/api/v1")
app.include_router(simulator.router, prefix="/api/v1")


@app.get("/")
def read_root():
    return {
        "message": "Welcome to GridPulse API",
        "version": "1.0.0",
        "docs": "/docs",
        "health": "/health"
    }


@app.get("/health")
def health_check():
    return {
        "status": "healthy",
        "service": "GridPulse API",
        "version": "1.0.0"
    }


@app.get("/health/detailed")
def detailed_health_check():
    """Detailed health check with system information."""
    import sys
    import platform
    return {
        "status": "healthy",
        "service": "GridPulse API",
        "version": "1.0.0",
        "python_version": sys.version,
        "platform": platform.platform(),
        "endpoints": {
            "projects": "/api/v1/projects",
            "predictor": "/api/v1/predictor",
            "chatbot": "/api/v1/chatbot",
            "simulator": "/api/v1/simulator"
        }
    }


if __name__ == "__main__":
    import uvicorn
    uvicorn.run("app.main:app", host="127.0.0.1", port=8000, reload=True)