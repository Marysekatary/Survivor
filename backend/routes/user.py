from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.security import OAuth2PasswordBearer
from sqlalchemy.orm import Session
from jose import JWTError
from backend.database import get_db
from backend.database import SessionLocal
from backend.models import User
from backend.schema import UserUpdateIn, UserOut
from backend.jwt_utils import decode_access_token

router = APIRouter(prefix="/user", tags=["user"])
oauth2_scheme = OAuth2PasswordBearer(tokenUrl="/api/auth/login")


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


@router.get("/me", response_model=UserOut)
def get_my_profile(
    db: Session = Depends(get_db),
    token: str = Depends(oauth2_scheme),
):
    try:
        data = decode_access_token(token)
    except JWTError:
        raise HTTPException(status_code=401, detail="Invalid or expired token")

    user_id = data.get("sub")
    if not user_id:
        raise HTTPException(status_code=401, detail="Invalid token payload")

    user: User | None = db.query(User).get(int(user_id))
    if not user:
        raise HTTPException(status_code=404, detail="User not found")

    return user


@router.put("/profile", response_model=UserOut)
def update_my_profile(
    payload: UserUpdateIn,
    db: Session = Depends(get_db),
    token: str = Depends(oauth2_scheme),
):
    try:
        data = decode_access_token(token)
    except JWTError:
        raise HTTPException(status_code=401, detail="Invalid or expired token")

    user_id = data.get("sub")
    if not user_id:
        raise HTTPException(status_code=401, detail="Invalid token payload")

    user: User | None = db.query(User).get(int(user_id))
    if not user:
        raise HTTPException(status_code=404, detail="User not found")

    if payload.email and payload.email != user.email:
        exists = db.query(User).filter(
            User.email == payload.email, User.id != user.id
        ).first()
        if exists:
            raise HTTPException(
                status_code=status.HTTP_409_CONFLICT,
                detail="Email already in use",
            )
    if payload.name is not None:
        user.name = payload.name.strip() or user.name
    if payload.email is not None:
        user.email = payload.email

    db.add(user)
    db.commit()
    db.refresh(user)
    return user
