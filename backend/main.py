from fastapi import FastAPI, Depends
from sqlalchemy.orm import Session
from backend.database import Base, engine, SessionLocal
import backend.models as models
from backend.api_fetching import fetch_api_async
import asyncio

app = FastAPI()

# create tables
@app.on_event("startup")
def on_startup():
    Base.metadata.create_all(bind=engine)

# Dependency
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

@app.get("/")
async def root():
    data = await fetch_api_async()
    return data

@app.get("/login")
def read_users(db: Session = Depends(get_db)) -> dict:
    return {}
