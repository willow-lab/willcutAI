from fastapi import APIRouter
from app.api.v1 import auth, users, projects, render, billing, templates

api_router = APIRouter()

# Include all route modules
api_router.include_router(auth.router, prefix="/auth", tags=["authentication"])
api_router.include_router(users.router, prefix="/users", tags=["users"])
api_router.include_router(projects.router, prefix="/projects", tags=["projects"])
api_router.include_router(render.router, prefix="/render", tags=["render"])
api_router.include_router(billing.router, prefix="/billing", tags=["billing"])
api_router.include_router(templates.router, prefix="/templates", tags=["templates"])
