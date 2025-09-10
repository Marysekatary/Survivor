from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from backend.database import SessionLocal
from backend import models, schema
from backend.database import get_db


router = APIRouter(prefix="/news", tags=["news"])

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

# ✅ READ all
@router.get("/", response_model=list[schema.NewsOut])
def list_news(db: Session = Depends(get_db)):
    return db.query(models.News).all()

# ✅ CREATE
@router.post("/", response_model=schema.NewsOut)
def create_news(news: schema.NewsCreate, db: Session = Depends(get_db)):
    db_news = models.News(**news.dict())
    db.add(db_news)
    db.commit()
    db.refresh(db_news)
    return db_news

@router.get("/{news_id}", response_model=schema.NewsOut)
def get_news(news_id: int, db: Session = Depends(get_db)):
    news = db.query(models.News).filter(models.News.id == news_id).first()
    if not news:
        raise HTTPException(status_code=404, detail="News not found")
    return news

@router.put("/{news_id}", response_model=schema.NewsOut)
def update_news(news_id: int, updated: schema.NewsUpdate, db: Session = Depends(get_db)):
    news = db.query(models.News).filter(models.News.id == news_id).first()
    if not news:
        raise HTTPException(status_code=404, detail="News not found")

    for key, value in updated.dict(exclude_unset=True).items():
        setattr(news, key, value)

    db.commit()
    db.refresh(news)
    return news

@router.delete("/{news_id}")
def delete_news(news_id: int, db: Session = Depends(get_db)):
    news = db.query(models.News).filter(models.News.id == news_id).first()
    if not news:
        raise HTTPException(status_code=404, detail="News not found")
    db.delete(news)
    db.commit()
    return {"detail": "News deleted"}
