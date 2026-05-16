from datetime import datetime
from typing import List, Optional

from pydantic import BaseModel, EmailStr


class ActivityCreate(BaseModel):
    student_name: str
    email: EmailStr
    course: Optional[str] = None
    activity_type: str
    topic: str
    hours_spent: float
    activity_date: str
    mentor_name: Optional[str] = None
    status: Optional[str] = None
    score: Optional[float] = None


class Activity(ActivityCreate):
    id: int
    created_at: Optional[datetime] = None

    class Config:
        from_attributes = True


class MostActiveStudent(BaseModel):
    name: Optional[str] = None
    email: Optional[EmailStr] = None
    total_hours: float = 0.0


class Summary(BaseModel):
    totalActivities: int
    totalHours: float
    totalStudents: int
    mostActiveStudent: Optional[MostActiveStudent] = None
    recentActivities: List[Activity] = []
