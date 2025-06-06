# app/schemas.py
from pydantic import BaseModel
from typing import List, Optional

class UserCreate(BaseModel):
    fullName: str
    email: str
    password: str

class User(BaseModel):
    id: int
    fullName: str
    email: str
    token: Optional[str] = None  

    class Config:
        from_attributes = True 
