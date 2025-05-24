from fastapi import APIRouter
from models import data

router = APIRouter()

@router.get("/topics")
def get_topics():
    return data.topics
