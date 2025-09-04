from fastapi import FastAPI, Depends
from sqlalchemy.orm import Session
from backend.database import Base, engine, SessionLocal, API_KEY
import backend.models as models
import httpx
import time

app = FastAPI()

# create dt
@app.on_event("startup")
def on_startup():
    Base.metadata.create_all(bind=engine)

def fetch_data_from_url(url: str, header: dict, retries=2):
    for attempt in range(retries):
        try:
            response = httpx.get(url, headers=header, timeout=15.0)
            response.raise_for_status()
            return response.json()
        except httpx.HTTPStatusError as e:
            if response.status_code >= 500 and attempt < retries - 1:
                time.sleep(2 ** attempt)
                continue
            else:
                return {"error": f"Failed to fetch {url}: {e}"}
        except Exception as e:
            return {"error": f"Failed to fetch {url}: {e}"}

def fetch_data_from_url_and_id(url : str, header : dict):
    fetched_data = fetch_data_from_url(url, header)
    result = []

    for data in fetched_data:
        detail = fetch_data_from_url(f"{url}/{data['id']}", header)
        if isinstance(detail, dict) and "error" in detail:
            result.append({"id": data['id'], "error": detail["error"]})
        else:
            result.append(detail)
    
    return result

# Dependency
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

@app.get("/")
def root() -> list:
    return fetch_data_from_url_and_id("https://api.jeb-incubator.com/startups", {"X-Group-Authorization" : API_KEY})


@app.get("/login")
def read_users(db: Session = Depends(get_db)) -> dict:
    return {}
