from sqlalchemy import Column, Integer, String, Float, DateTime
from sqlalchemy.sql import func

from .database import Base


class Activity(Base):
    __tablename__ = 'activities'

    id = Column(Integer, primary_key=True, index=True)
    student_name = Column(String, nullable=False)
    email = Column(String, nullable=False, index=True)
    course = Column(String, nullable=True)
    activity_type = Column(String, nullable=False)
    topic = Column(String, nullable=False)
    hours_spent = Column(Float, nullable=False)
    activity_date = Column(String, nullable=False)
    mentor_name = Column(String, nullable=True)
    status = Column(String, nullable=True)
    score = Column(Float, nullable=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
