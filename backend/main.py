import os
from typing import Optional

from dotenv import load_dotenv
from fastapi import Depends, FastAPI, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session

from . import database, models, schemas

load_dotenv()

models.Base.metadata.create_all(bind=database.engine)

app = FastAPI(title='Student Activity Tracker API')

FRONTEND_URLS = os.getenv(
    'FRONTEND_URLS',
    'http://localhost:5173,http://127.0.0.1:5173,http://localhost:5174,http://127.0.0.1:5174,http://localhost:3000,http://127.0.0.1:3000'
)
allow_origins = [url.strip() for url in FRONTEND_URLS.split(',')]

app.add_middleware(
    CORSMiddleware,
    allow_origins=allow_origins,
    allow_credentials=True,
    allow_methods=['*'],
    allow_headers=['*'],
)


def get_db():
    db = database.SessionLocal()
    try:
        yield db
    finally:
        db.close()


@app.get('/')
def root():
    return {'message': 'Student Activity Tracker API is running'}


@app.post('/activities', response_model=schemas.Activity, status_code=201)
def create_activity(activity: schemas.ActivityCreate, db: Session = Depends(get_db)):
    db_activity = models.Activity(
        student_name=activity.student_name,
        email=activity.email,
        course=activity.course,
        activity_type=activity.activity_type,
        topic=activity.topic,
        hours_spent=activity.hours_spent,
        activity_date=activity.activity_date,
        mentor_name=activity.mentor_name,
        status=activity.status,
        score=activity.score,
    )
    db.add(db_activity)
    db.commit()
    db.refresh(db_activity)
    return db_activity


@app.get('/activities', response_model=list[schemas.Activity])
def list_activities(q: Optional[str] = Query(None, title='Search query'), db: Session = Depends(get_db)):
    query = db.query(models.Activity)
    if q:
        search = f'%{q.lower()}%'
        query = query.filter(
            models.Activity.student_name.ilike(search)
            | models.Activity.activity_type.ilike(search)
            | models.Activity.topic.ilike(search)
            | models.Activity.course.ilike(search)
        )
    activities = query.order_by(models.Activity.id.desc()).all()
    return activities


@app.get('/summary', response_model=schemas.Summary)
def get_summary(db: Session = Depends(get_db)):
    activities = db.query(models.Activity).all()
    total_entries = len(activities)
    total_hours = sum(activity.hours_spent for activity in activities)

    students = {}
    for activity in activities:
        email = activity.email
        student = students.setdefault(email, {'name': activity.student_name, 'email': email, 'total_hours': 0.0})
        student['total_hours'] += activity.hours_spent

    most_active = None
    if students:
        most_active = max(students.values(), key=lambda item: item['total_hours'])

    recent_activities = sorted(activities, key=lambda item: item.id, reverse=True)[:5]

    return schemas.Summary(
        totalActivities=total_entries,
        totalHours=total_hours,
        totalStudents=len(students),
        mostActiveStudent=schemas.MostActiveStudent(**most_active) if most_active else None,
        recentActivities=recent_activities,
    )
