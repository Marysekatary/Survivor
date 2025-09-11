# backend/routes/startup.py
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from backend.database import SessionLocal
from backend import models
from backend.schema import StartupOut
from backend.auth_utils import get_current_user

router = APIRouter(prefix="/startups", tags=["startups"])

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

@router.get("/", response_model=list[StartupOut])
def get_startups(db: Session = Depends(get_db)):
    return db.query(models.Startup).all()

@router.get("/me", response_model=StartupOut)
def get_my_startup(
    current_user: models.User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    if not current_user.founder_id:
        raise HTTPException(status_code=404, detail="This user is not a founder")

    founder = db.query(models.Founder).filter(models.Founder.id == current_user.founder_id).first()
    if not founder or not founder.startup:
        raise HTTPException(status_code=404, detail="No startup linked to this user")

    return founder.startup

@router.delete("/{startup_id}")
def delete_startup(
    startup_id: int,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user)
):
    if current_user.role != "admin": 
        raise HTTPException(status_code=403, detail="Not authorized")

    startup = db.query(models.Startup).filter(models.Startup.id == startup_id).first()
    if not startup:
        raise HTTPException(status_code=404, detail="Startup not found")

    db.delete(startup)
    db.commit()
    return {"message": "Startup deleted successfully"}