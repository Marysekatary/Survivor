from fastapi import FastAPI, Depends
from fastapi.middleware.cors import CORSMiddleware
import os
from sqlalchemy.orm import Session
from backend.database import Base, engine, SessionLocal
import backend.models as models
from backend.api_fetching import fetch_api_async
from backend.routes import auth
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

#---------------------------------------------------
# Chat gpt : still need to be understand (no time)

# Allow the Front to call the API
app.add_middleware(
    CORSMiddleware,
    allow_origins=[os.getenv("FRONTEND_ORIGIN", "http://localhost:3000")],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Mount endpoints under /api/.../*
app.include_router(auth.router, prefix="/api")


@app.get("/api/health")
async def health():
    return {"status": "ok"}
#---------------------------------------------------
