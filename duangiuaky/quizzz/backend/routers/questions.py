from fastapi import APIRouter
from models import data

router = APIRouter()

@router.get("/questions/{topic_id}")
def get_questions_by_topic(topic_id: int):
    result = [q for q in data.questions if q["topicId"] == topic_id]
    return result
