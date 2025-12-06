from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from fastapi.staticfiles import StaticFiles
import os

app = FastAPI(
    title="BuyAnything API",
    description="E-commerce API built with FastAPI",
    version="1.0.0",
    docs_url="/docs",
    redoc_url="/redoc",
)

# Ensure media directory exists
os.makedirs("app/media/products", exist_ok=True)

app.mount("/media", StaticFiles(directory="app/media"), name="media")

# CORS Middleware
origins = [
    "http://localhost:3000",
    "http://localhost:5173",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

from app.api.api import api_router
from app.core.config import settings

app.include_router(api_router, prefix=settings.API_V1_STR)

@app.get("/")
async def root():
    return {"message": "Welcome to BuyAnything API"}

@app.get("/health")
async def health_check():
    return {"status": "healthy"}
