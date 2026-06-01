from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv
import os

load_dotenv()

app = FastAPI(
    title="Multi-Agent Enterprise Platform",
    description="基于 LangGraph 的企业级多智能体平台 API",
    version="0.1.0",
)

# CORS
cors_origins = os.getenv("CORS_ORIGINS", "http://localhost:5173").split(",")
app.add_middleware(
    CORSMiddleware,
    allow_origins=cors_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/health")
async def health():
    return {"status": "ok" }


# TODO: Register API routes
# from api.routes import research, ecommerce
# app.include_router(research.router, prefix="/api/agent/research", tags=["research"])
# app.include_router(ecommerce.router, prefix="/api/agent/ecommerce", tags=["ecommerce"])
