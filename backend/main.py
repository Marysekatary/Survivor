from fastapi import FastAPI, Depends
from sqlalchemy.orm import Session
from backend.database import Base, engine, SessionLocal, API_KEY
import backend.models as models
import httpx

app = FastAPI()

# create dt
@app.on_event("startup")
def on_startup():
    Base.metadata.create_all(bind=engine)

def fetch_and_print_startups():
    url = "https://api.jeb-incubator.com/startups"
    header = {"X-Group-Authorization": API_KEY}

    try:
        response = httpx.get(url, headers = header, timeout=3.0)
        response.raise_for_status()  # Raise error for 4xx/5xx
        startups = response.json()
        return startups

    except Exception as e:
        return [f"Failed to fetch startups: {e}"]

def dump():
    shit = []
    shit.append(fetch_and_print_startups())
    shit.append("--------------------------")
    return shit

# Dependency
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

@app.get("/")
def root() -> list:
    return dump()


@app.get("/login")
def read_users(db: Session = Depends(get_db)) -> dict:
    return {}
