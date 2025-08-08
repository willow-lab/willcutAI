from fastapi import APIRouter, Depends, HTTPException, status, UploadFile, File
from sqlalchemy.orm import Session
from pydantic import BaseModel
from typing import List, Optional, Dict, Any
import json

from app.core.database import get_db
from app.core.security import get_current_active_user
from app.models.user import User
from app.models.project import Project, Asset

router = APIRouter()

class ProjectCreate(BaseModel):
    name: str
    description: Optional[str] = None
    project_type: str  # 2d, 3d
    animation_style: Optional[str] = None
    duration: int = 15
    resolution: str = "1920x1080"
    fps: int = 30

class ProjectUpdate(BaseModel):
    name: Optional[str] = None
    description: Optional[str] = None
    project_data: Optional[Dict[str, Any]] = None
    is_public: Optional[bool] = None

class ProjectResponse(BaseModel):
    id: str
    name: str
    description: Optional[str]
    project_type: str
    animation_style: Optional[str]
    duration: int
    resolution: str
    fps: int
    preview_url: Optional[str]
    thumbnail_url: Optional[str]
    is_public: bool
    is_template: bool
    tags: List[str]
    created_at: str
    updated_at: str

@router.post("/", response_model=ProjectResponse)
async def create_project(
    project_data: ProjectCreate,
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    project = Project(
        name=project_data.name,
        description=project_data.description,
        project_type=project_data.project_type,
        animation_style=project_data.animation_style,
        duration=project_data.duration,
        resolution=project_data.resolution,
        fps=project_data.fps,
        owner_id=current_user.id
    )
    
    db.add(project)
    db.commit()
    db.refresh(project)
    
    return ProjectResponse(
        id=project.id,
        name=project.name,
        description=project.description,
        project_type=project.project_type,
        animation_style=project.animation_style,
        duration=project.duration,
        resolution=project.resolution,
        fps=project.fps,
        preview_url=project.preview_url,
        thumbnail_url=project.thumbnail_url,
        is_public=project.is_public,
        is_template=project.is_template,
        tags=project.tags or [],
        created_at=project.created_at.isoformat(),
        updated_at=project.updated_at.isoformat() if project.updated_at else None
    )

@router.get("/", response_model=List[ProjectResponse])
async def get_projects(
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db),
    skip: int = 0,
    limit: int = 100
):
    projects = db.query(Project).filter(Project.owner_id == current_user.id).offset(skip).limit(limit).all()
    
    return [
        ProjectResponse(
            id=project.id,
            name=project.name,
            description=project.description,
            project_type=project.project_type,
            animation_style=project.animation_style,
            duration=project.duration,
            resolution=project.resolution,
            fps=project.fps,
            preview_url=project.preview_url,
            thumbnail_url=project.thumbnail_url,
            is_public=project.is_public,
            is_template=project.is_template,
            tags=project.tags or [],
            created_at=project.created_at.isoformat(),
            updated_at=project.updated_at.isoformat() if project.updated_at else None
        )
        for project in projects
    ]

@router.get("/{project_id}", response_model=ProjectResponse)
async def get_project(
    project_id: str,
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    project = db.query(Project).filter(
        Project.id == project_id,
        Project.owner_id == current_user.id
    ).first()
    
    if not project:
        raise HTTPException(status_code=404, detail="Project not found")
    
    return ProjectResponse(
        id=project.id,
        name=project.name,
        description=project.description,
        project_type=project.project_type,
        animation_style=project.animation_style,
        duration=project.duration,
        resolution=project.resolution,
        fps=project.fps,
        preview_url=project.preview_url,
        thumbnail_url=project.thumbnail_url,
        is_public=project.is_public,
        is_template=project.is_template,
        tags=project.tags or [],
        created_at=project.created_at.isoformat(),
        updated_at=project.updated_at.isoformat() if project.updated_at else None
    )

@router.put("/{project_id}", response_model=ProjectResponse)
async def update_project(
    project_id: str,
    project_update: ProjectUpdate,
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    project = db.query(Project).filter(
        Project.id == project_id,
        Project.owner_id == current_user.id
    ).first()
    
    if not project:
        raise HTTPException(status_code=404, detail="Project not found")
    
    # Update fields
    if project_update.name is not None:
        project.name = project_update.name
    if project_update.description is not None:
        project.description = project_update.description
    if project_update.project_data is not None:
        project.project_data = project_update.project_data
    if project_update.is_public is not None:
        project.is_public = project_update.is_public
    
    db.commit()
    db.refresh(project)
    
    return ProjectResponse(
        id=project.id,
        name=project.name,
        description=project.description,
        project_type=project.project_type,
        animation_style=project.animation_style,
        duration=project.duration,
        resolution=project.resolution,
        fps=project.fps,
        preview_url=project.preview_url,
        thumbnail_url=project.thumbnail_url,
        is_public=project.is_public,
        is_template=project.is_template,
        tags=project.tags or [],
        created_at=project.created_at.isoformat(),
        updated_at=project.updated_at.isoformat() if project.updated_at else None
    )

@router.delete("/{project_id}")
async def delete_project(
    project_id: str,
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    project = db.query(Project).filter(
        Project.id == project_id,
        Project.owner_id == current_user.id
    ).first()
    
    if not project:
        raise HTTPException(status_code=404, detail="Project not found")
    
    db.delete(project)
    db.commit()
    
    return {"message": "Project deleted successfully"}

@router.post("/{project_id}/generate")
async def generate_animation(
    project_id: str,
    prompt: str,
    style: str = "gadzhi",  # gadzhi, cinematic, etc.
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    project = db.query(Project).filter(
        Project.id == project_id,
        Project.owner_id == current_user.id
    ).first()
    
    if not project:
        raise HTTPException(status_code=404, detail="Project not found")
    
    # TODO: Implement AI generation logic
    # This would integrate with AI models for animation generation
    
    # For now, return a mock response
    return {
        "message": "Animation generation started",
        "job_id": "mock_job_id",
        "status": "processing"
    }
