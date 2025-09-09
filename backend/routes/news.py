from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from backend.database import SessionLocal
from backend import models, schema

router = APIRouter(prefix="/news", tags=["news"])

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

@router.get("/", response_model=list[schema.NewsOut])
def list_news(db: Session = Depends(get_db)):
    return db.query(models.News).all()
