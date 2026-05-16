import os
from dotenv import load_dotenv
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker, declarative_base

load_dotenv()

BACKEND_DIR = os.path.dirname(os.path.abspath(__file__))
DATABASE_NAME = os.getenv('DATABASE_PATH', 'activities.db')
DATABASE_PATH = os.path.join(BACKEND_DIR, DATABASE_NAME)
DATABASE_URL = f'sqlite:///{DATABASE_PATH}'

engine = create_engine(
    DATABASE_URL,
    connect_args={'check_same_thread': False}
)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()


def init_db():
    Base.metadata.create_all(bind=engine)
