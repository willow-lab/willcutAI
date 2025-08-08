@echo off
echo 🚀 Starting WillCutAI Development Environment...

REM Check if Node.js is installed
node --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Node.js is not installed. Please install Node.js first.
    pause
    exit /b 1
)

REM Check if Python is installed
python --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Python is not installed. Please install Python first.
    pause
    exit /b 1
)

REM Create directories if they don't exist
if not exist "frontend" mkdir frontend
if not exist "backend" mkdir backend
if not exist "shared" mkdir shared
if not exist "docs" mkdir docs
if not exist "scripts" mkdir scripts

echo 📦 Installing frontend dependencies...
cd frontend
call npm install
if errorlevel 1 (
    echo ❌ Failed to install frontend dependencies
    pause
    exit /b 1
)

echo 🐍 Setting up backend environment...
cd ..\backend
python -m venv .venv
if errorlevel 1 (
    echo ⚠️  Virtual environment creation failed, continuing...
)

REM Activate virtual environment
call .venv\Scripts\activate.bat

echo 📦 Installing backend dependencies...
pip install --upgrade pip
pip install -r requirements.txt
if errorlevel 1 (
    echo ❌ Failed to install backend dependencies
    pause
    exit /b 1
)

REM Copy env file if not exists
if not exist ".env" (
    copy env.example .env
    echo ⚠️  Please configure your .env file in the backend directory
)

echo 🗄️  Setting up database...
alembic upgrade head
if errorlevel 1 (
    echo ⚠️  Database setup skipped - ensure PostgreSQL is running
)

echo 🔧 Starting backend server...
start "WillCutAI Backend" cmd /k "call .venv\Scripts\activate.bat && uvicorn app.main:app --reload --host 0.0.0.0 --port 8000"

echo 👷 Starting Celery worker...
start "WillCutAI Worker" cmd /k "call .venv\Scripts\activate.bat && celery -A app.worker.celery_app worker -l info"

echo 🎨 Starting frontend development server...
cd ..\frontend
start "WillCutAI Frontend" cmd /k "npm run dev"

echo ✅ WillCutAI is starting up!
echo 📱 Frontend: http://localhost:3000
echo 🔌 Backend API: http://localhost:8000
echo 📚 API Docs: http://localhost:8000/docs
echo.
echo Press any key to stop all services...
pause

REM Stop all background processes
taskkill /f /im node.exe >nul 2>&1
taskkill /f /im python.exe >nul 2>&1
echo 🛑 Stopped all WillCutAI services
