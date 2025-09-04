from fastapi import FastAPI, Depends
from sqlalchemy.orm import Session
from backend.database import Base, engine, SessionLocal, API_KEY
import backend.models as models
import httpx
import time
import asyncio

app = FastAPI()

# create dt
@app.on_event("startup")
def on_startup():
    Base.metadata.create_all(bind=engine)

async def fetch_data_from_url_async(url: str, headers: dict, retries=2) -> dict:
    for attempt in range(retries):
        try:
            async with httpx.AsyncClient(timeout=15.0) as client:
                response = await client.get(url, headers=headers)
                response.raise_for_status()
                return response.json()
        except httpx.HTTPStatusError as e:
            if response.status_code >= 500 and attempt < retries - 1:
                # exponential backoff before retrying
                await asyncio.sleep(2 * (2 ** attempt))
                continue
            else:
                return {"error": f"Failed to fetch {url}: {e}"}
        except Exception as e:
            return {"error": f"Failed to fetch {url}: {e}"}

async def fetch_data_from_url_and_id_async(url: str, headers: dict) -> list:
    fetched_data = await fetch_data_from_url_async(url, headers)
    if isinstance(fetched_data, dict) and "error" in fetched_data:
        return fetched_data

    tasks = [fetch_data_from_url_async(f"{url}/{data['id']}", headers) for data in fetched_data]
    details = await asyncio.gather(*tasks)

    result = []
    for data, detail in zip(fetched_data, details):
        if isinstance(detail, dict) and "error" in detail:
            result.append({"id": data['id'], "error": detail["error"]})
        else:
            result.append(detail)
    return result

async def fetch_api_async():
    headers = {"X-Group-Authorization": API_KEY}
    urls = [
        "https://api.jeb-incubator.com/users",
        "https://api.jeb-incubator.com/investors",
        "https://api.jeb-incubator.com/startups",
        "https://api.jeb-incubator.com/news",
        "https://api.jeb-incubator.com/events",
        "https://api.jeb-incubator.com/partners",
    ]

    tasks = [fetch_data_from_url_and_id_async(url, headers) for url in urls]
    content = await asyncio.gather(*tasks)
    return content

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
