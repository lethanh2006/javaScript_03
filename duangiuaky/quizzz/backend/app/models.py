# app/models.py
from sqlalchemy import Column, Integer, String, ForeignKey
from sqlalchemy.orm import relationship
from app.database import Base

class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    fullName = Column(String)
    email = Column(String, unique=True, index=True)
    password = Column(String)
    token = Column(String, nullable=True)

    answers = relationship("Answer", back_populates="user")  

class Answer(Base):
    __tablename__ = "answers"

    id = Column(Integer, primary_key=True, index=True)
    userId = Column(Integer, ForeignKey("users.id"))
    topicId = Column(Integer, ForeignKey("topics.id"))
    answers = Column(String)

    user = relationship("User", back_populates="answers")  
