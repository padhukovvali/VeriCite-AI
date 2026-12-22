import logging
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.api.routes import router

logging.basicConfig(level=logging.INFO)
app = FastAPI(title="VeriCite AI", version="1.0.0")
from app.core.config import settings
allowed_origins = ["http://localhost:5173", "http://127.0.0.1:5173"]
if settings.frontend_origin:
    allowed_origins.append(settings.frontend_origin.rstrip("/"))
app.add_middleware(CORSMiddleware, allow_origins=allowed_origins,
                   allow_methods=["GET", "POST", "OPTIONS"],
                   allow_headers=["Content-Type"], max_age=600)
app.include_router(router)
