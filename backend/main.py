from fastapi import FastAPI, Depends
from sqlalchemy.orm import Session
from backend.database import Base, engine, SessionLocal
import backend.models as models

app = FastAPI()

# create dt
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
def root() -> dict:
    return {"message": "Backend is running"}

@app.get("/login")
def read_users(db: Session = Depends(get_db)) -> dict:
    return {}
