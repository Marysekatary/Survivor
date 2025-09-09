from typing import Optional
from typing import List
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
    class Config:
        from_attributes = True