#!/usr/bin/env bash
set -e

echo "🚀 Starting WillCutAI Development Environment..."

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js first."
    exit 1
fi

# Check if Python is installed
if ! command -v python &> /dev/null; then
    echo "❌ Python is not installed. Please install Python first."
    exit 1
fi

# Create directories if they don't exist
mkdir -p frontend backend shared docs scripts

echo "📦 Installing frontend dependencies..."
cd frontend
npm install

echo "🐍 Setting up backend environment..."
cd ../backend
python -m venv .venv || true

# Activate virtual environment based on OS
if [[ "$OSTYPE" == "msys" || "$OSTYPE" == "win32" ]]; then
    source .venv/Scripts/activate
else
    source .venv/bin/activate
fi

pip install --upgrade pip
pip install -r requirements.txt

# Copy env file if not exists
cp .env.example .env 2>/dev/null || echo "⚠️  Please create .env file in backend directory"

echo "🗄️  Setting up database..."
alembic upgrade head 2>/dev/null || echo "⚠️  Database setup skipped - ensure PostgreSQL is running"

echo "🔧 Starting backend server..."
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000 &
BACKEND_PID=$!

echo "👷 Starting Celery worker..."
celery -A app.worker.celery_app worker -l info &
WORKER_PID=$!

echo "🎨 Starting frontend development server..."
cd ../frontend
npm run dev &
FRONTEND_PID=$!

echo "✅ WillCutAI is starting up!"
echo "📱 Frontend: http://localhost:3000"
echo "🔌 Backend API: http://localhost:8000"
echo "📚 API Docs: http://localhost:8000/docs"
echo ""
echo "Press Ctrl+C to stop all services"

# Function to cleanup processes on exit
cleanup() {
    echo ""
    echo "🛑 Stopping WillCutAI services..."
    kill $BACKEND_PID 2>/dev/null || true
    kill $WORKER_PID 2>/dev/null || true
    kill $FRONTEND_PID 2>/dev/null || true
    exit 0
}

# Set up signal handlers
trap cleanup SIGINT SIGTERM

# Wait for all background processes
wait
