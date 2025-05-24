from fastapi import APIRouter
from models import data

router = APIRouter()

@router.get("/users")
def get_users():
    return data.users
