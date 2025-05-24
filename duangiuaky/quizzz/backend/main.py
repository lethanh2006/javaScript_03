from fastapi import FastAPI
from routers import users, topics, questions, answers

app = FastAPI()

app.include_router(users.router)
app.include_router(topics.router)
app.include_router(questions.router)
app.include_router(answers.router)
