from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from backend.database import SessionLocal
from backend import models
from backend.auth_utils import get_current_user
from backend.schema import AdminStatsOut

router = APIRouter(prefix="/admin", tags=["admin"])

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

@router.get("/stats", response_model=AdminStatsOut)
def get_admin_stats(
    current_user: models.User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    if current_user.role != "admin":
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Not enough permissions"
        )

    startups_count = db.query(models.Startup).count()
    users_count = db.query(models.User).count()
    news_count = db.query(models.News).count()
    events_count = db.query(models.Event).count()

    return {
        "startups_count": startups_count,
        "users_count": users_count,
        "news_count": news_count,
        "events_count": events_count,
    }
