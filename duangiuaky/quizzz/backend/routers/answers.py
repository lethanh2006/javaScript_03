from fastapi import APIRouter
from pydantic import BaseModel
from models import data

router = APIRouter()

class Answer(BaseModel):
    userId: int
    topicId: int
    answers: list[dict]  

@router.post("/submit-answer")
def submit_answer(payload: Answer):
    correct = 0
    total = 0

    for a in payload.answers:
        question = next((q for q in data.questions if q["id"] == str(a["questionId"])), None)
        if question:
            total += 1
            if question["correctAnswer"] == a["answers"]:
                correct += 1

    return {"userId": payload.userId, "topicId": payload.topicId, "correct": correct, "total": total}
