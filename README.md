# Student Activity Tracker

A full stack web application designed to track student activities, monitor progress, and manage course-related work. Built with modern technologies for a seamless user experience.

## Project Overview

The Student Activity Tracker is a comprehensive solution for educational institutions and mentors to:
- Record and track student activities and assignments
- Monitor the time spent on various coursework
- Generate activity summaries and reports
- Identify the most active students and their progress
- Maintain a centralized database of student activities

This application provides both a responsive web interface and a robust REST API backend.

## Features

- **Activity Management**
  - Create, view, and manage student activities
  - Track hours spent on different tasks
  - Categorize activities by type and course
  - Monitor activity status and scoring

- **Dashboard & Reporting**
  - Real-time activity summary with key metrics
  - Visual charts for activity hours distribution
  - Recent activity feed
  - Student performance statistics

- **User-Friendly Interface**
  - Responsive design optimized for all devices
  - Clean and intuitive navigation
  - Form validation with helpful error messages
  - Loading states and error handling

- **Robust Backend**
  - RESTful API with comprehensive endpoints
  - Data persistence with SQLite database
  - Input validation and error handling
  - CORS support for frontend integration

## Tech Stack

### Frontend
| Technology | Purpose |
|-----------|---------|
| **React 18.2.0** | UI library and component framework |
| **Vite 5.4.21** | Lightning-fast build tool and dev server |
| **React Router v6** | Client-side routing and navigation |
| **TanStack Query** | Data fetching and state management |
| **React Hook Form** | Efficient form state management |
| **Tailwind CSS 3.4.17** | Utility-first CSS framework |
| **Flowbite** | Pre-built component library |
| **Axios** | HTTP client for API communication |
| **Recharts** | Interactive charting library |

### Backend
| Technology | Purpose |
|-----------|---------|
| **FastAPI** | Modern, fast Python web framework |
| **Python 3.13.9** | Programming language |
| **Uvicorn** | ASGI web server for FastAPI |
| **SQLAlchemy** | ORM for database operations |
| **Pydantic** | Data validation and parsing |
| **SQLite** | Lightweight database engine |

## Getting Started

### Frontend Setup

#### 1. Clone the Repository

```bash
git clone https://github.com/yourusername/student-tracker.git
cd student-tracker/frontend
```

#### 2. Install Dependencies

```bash
npm install
```

This installs all required packages including React, Vite, Tailwind CSS, and other dependencies.

#### 3. Configure Environment Variables

add `.env` with your configuration:

```env
# API Base URL - Backend server address
VITE_API_URL=http://127.0.0.1:8000

# Application Environment
VITE_APP_NAME=Student Activity Tracker
VITE_APP_VERSION=1.0.0

# Feature Flags
VITE_ENABLE_LOGGING=false
```

#### 4. Start the Development Server

```bash
npm run dev
```

The frontend will start at `http://localhost:5173` (or the next available port).

### Backend Setup

#### 1. Navigate to Backend Folder

```bash
cd backend
```

Or if starting from the root directory:

```bash
cd Student-Tracker/backend
```

#### 2. Create Virtual Environment

**On Windows:**
```bash
python -m venv venv
venv\Scripts\activate
```

**On macOS/Linux:**
```bash
python -m venv venv
source venv/bin/activate
```

#### 3. Install Dependencies

```bash
pip install -r requirements.txt
```

This installs FastAPI, Uvicorn, SQLAlchemy, Pydantic, and other required packages.

#### 4. Configure Environment Variables


add `.env` with your configuration:

```env
# Database Configuration
DATABASE_PATH=activities.db

# Server Configuration
SERVER_HOST=127.0.0.1
SERVER_PORT=8000
DEBUG_MODE=True

# CORS Configuration (Frontend URLs)
FRONTEND_URLS=http://localhost:5173,http://127.0.0.1:5173,http://localhost:5174,http://127.0.0.1:5174,http://localhost:3000,http://127.0.0.1:3000

# Application Info
APP_NAME=Student Activity Tracker API
APP_VERSION=1.0.0
```

#### 5. Start the Backend Server

```bash
uvicorn main:app --reload
```

The backend will start at `http://127.0.0.1:8000` with auto-reload enabled for development.

## API Endpoints

The backend provides the following REST API endpoints:

### Base URL
```
http://127.0.0.1:8000
```

## Running Both Services Together

To run the full stack application locally:

**Terminal 1 - Backend:**
```bash
cd backend
# Activate virtual environment (if not already active)
# Windows: venv\Scripts\activate
# macOS/Linux: source venv/bin/activate
uvicorn main:app --reload
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

Then open your browser and navigate to `http://localhost:5173`.

### Database
- The SQLite database (`activities.db`) is created automatically in the `backend` folder
- Database is persistent across restarts
- To reset the database, delete `activities.db` and restart the server

### CORS Configuration
- The backend is configured to accept requests from localhost on ports 5173, 5174, 3000, and 8000
- For production, update the `FRONTEND_URLS` in `.env` file in the backend folder
- Current configuration is optimized for development
