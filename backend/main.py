from fastapi import FastAPI, Depends
from sqlalchemy.orm import Session
from backend.database import Base, engine, SessionLocal
import backend.models as models
from backend.api_fetching import fetch_api_async
from backend.ingest import (
    insert_users, insert_founders, insert_investors, insert_startups_and_founders,
    insert_news, insert_partners, insert_events
)

app = FastAPI()

@app.on_event("startup")
async def on_startup():
    Base.metadata.create_all(bind=engine)

    data = await fetch_api_async()
    urls = ["users", "investors", "startups", "news", "events", "partners"]

    datasets = dict(zip(urls, data))

    db = SessionLocal()
    try:
        # investors first
        if isinstance(datasets["investors"], list):
            insert_investors(db, datasets["investors"])
        # then startups which also inserts founders
        if isinstance(datasets["startups"], list):
            insert_startups_and_founders(db, datasets["startups"])
        # then users safe now because founders + investors exist
        if isinstance(datasets["users"], list):
            insert_users(db, datasets["users"])
        # rest
        if isinstance(datasets["news"], list):
            insert_news(db, datasets["news"])
        if isinstance(datasets["partners"], list):
            insert_partners(db, datasets["partners"])
        if isinstance(datasets["events"], list):
            insert_events(db, datasets["events"])
    finally:
        db.close()

# Dependency
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

@app.get("/")
async def root():
    return {"message": "Backend is running"}

@app.get("/login")
def read_users(db: Session = Depends(get_db)) -> dict:
    return {}
