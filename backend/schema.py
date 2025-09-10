from typing import Optional
from typing import List
from datetime import date, datetime
from pydantic import BaseModel, EmailStr, Field

class RegisterIn(BaseModel):
    email: EmailStr
    password: str = Field(min_length=8)
    name: Optional[str] = "Anonymous"
    role: Optional[str] = "startup"

class LoginIn(BaseModel):
    email: EmailStr
    password: str

class UserUpdateIn(BaseModel):
    name: Optional[str] = None
    email: Optional[EmailStr] = None

class UserOut(BaseModel):
    id: int
    email: EmailStr
    name: str
    role: str
    class Config:
        from_attributes = True

class TokenOut(BaseModel):
    access_token: str
    token_type: str

class FounderOut(BaseModel):
    id: int
    name: str

    class Config:
        from_attributes = True

class StartupOut(BaseModel):
    id: int
    name: Optional[str] = None
    legal_status: Optional[str] = None
    address: Optional[str] = None
    email: Optional[str] = None
    phone: Optional[str] = None
    created_at: Optional[str] = None
    description: Optional[str] = None
    website_url: Optional[str] = None
    social_media_url: Optional[str] = None
    project_status: Optional[str] = None
    needs: Optional[str] = None
    sector: Optional[str] = None
    maturity: Optional[str] = None
    founders: List[FounderOut] = []
    projects: List["ProjectOut"] = []

    class Config:
        from_attributes = True
        
        
class NewsOut(BaseModel):
    id: int
    title: str
    description: str
    news_date: date | None
    location: str | None
    category: str | None
    startup_id: int | None

    class Config:
        from_attributes = True
        
class NewsBase(BaseModel):
    title: str
    description: str
    category: Optional[str] = None
    location: Optional[str] = None
    news_date: Optional[str] = None
    startup_id: Optional[int] = None


class NewsCreate(NewsBase):
    pass


class NewsUpdate(BaseModel):
    title: Optional[str] = None
    description: Optional[str] = None
    category: Optional[str] = None
    location: Optional[str] = None
    news_date: Optional[str] = None
    startup_id: Optional[int] = None


class NewsOut(NewsBase):
    id: int

    class Config:
        from_attributes = True

class EventOut(BaseModel):
    id: int
    name: str
    date: date | None
    location: str | None = None
    description: str | None = None
    event_type: str | None = None
    target_audience: str | None = None

    class Config:
        from_attributes = True
    
class EventBase(BaseModel):
    name: str
    description: Optional[str] = None
    location: Optional[str] = None
    event_type: Optional[str] = None
    target_audience: Optional[str] = None
    date: Optional[datetime] = None

class EventCreate(EventBase):
    pass

class EventOut(EventBase):
    id: int

    class Config:
        from_attributes = True 
        
class AdminStatsOut(BaseModel):
    startups_count: int
    users_count: int
    news_count: int
    events_count: int

    class Config:
        from_attributes = True

class ProjectBase(BaseModel):
    name: str
    description: Optional[str] = None
    status: Optional[str] = None
    link: Optional[str] = None
    startup_id: int

class ProjectCreate(ProjectBase):
    pass

class ProjectUpdate(BaseModel):
    name: Optional[str] = None
    description: Optional[str] = None
    status: Optional[str] = None
    link: Optional[str] = None
    startup_id: Optional[int] = None

class ProjectOut(ProjectBase):
    id: int

    class Config:
        from_attributes = True