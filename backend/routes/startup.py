from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from backend.database import SessionLocal
from backend import models
from typing import List
from backend.schema import StartupOut

router = APIRouter(prefix="/startups", tags=["startups"])

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

@router.get("/", response_model=List[StartupOut])
def get_startups(db: Session = Depends(get_db)):
    return db.query(models.Startup).all()
