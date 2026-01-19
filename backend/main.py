from fastapi import FastAPI
from prometheus_client import make_asgi_app
from .database import engine, Base
from .routers import transactions
from fastapi.middleware.cors import CORSMiddleware

# Create Database Tables
Base.metadata.create_all(bind=engine)

app = FastAPI(title="Fintech Transaction API", version="1.0.0")

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Prometheus Metrics
metrics_app = make_asgi_app()
app.mount("/metrics", metrics_app)

app.include_router(transactions.router)

@app.get("/")
def read_root():
    return {"message": "Fintech Transaction API is running"}

@app.get("/health")
def health_check():
    return {"status": "healthy"}
