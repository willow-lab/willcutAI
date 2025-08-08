from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from pydantic import BaseModel
from typing import List, Optional

from app.core.database import get_db
from app.core.security import get_current_active_user
from app.models.user import User
from app.models.project import Project

router = APIRouter()

class TemplateResponse(BaseModel):
    id: str
    name: str
    description: Optional[str]
    project_type: str
    animation_style: str
    duration: int
    resolution: str
    fps: int
    thumbnail_url: Optional[str]
    preview_url: Optional[str]
    tags: List[str]
    is_public: bool
    created_at: str

@router.get("/", response_model=List[TemplateResponse])
async def get_templates(
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db),
    project_type: Optional[str] = None,
    animation_style: Optional[str] = None,
    search: Optional[str] = None,
    skip: int = 0,
    limit: int = 50
):
    query = db.query(Project).filter(Project.is_template == True)
    
    # Filter by project type
    if project_type:
        query = query.filter(Project.project_type == project_type)
    
    # Filter by animation style
    if animation_style:
        query = query.filter(Project.animation_style == animation_style)
    
    # Search in name and description
    if search:
        query = query.filter(
            (Project.name.ilike(f"%{search}%")) |
            (Project.description.ilike(f"%{search}%"))
        )
    
    # Get public templates and user's own templates
    query = query.filter(
        (Project.is_public == True) |
        (Project.owner_id == current_user.id)
    )
    
    templates = query.offset(skip).limit(limit).all()
    
    return [
        TemplateResponse(
            id=template.id,
            name=template.name,
            description=template.description,
            project_type=template.project_type,
            animation_style=template.animation_style or "default",
            duration=template.duration,
            resolution=template.resolution,
            fps=template.fps,
            thumbnail_url=template.thumbnail_url,
            preview_url=template.preview_url,
            tags=template.tags or [],
            is_public=template.is_public,
            created_at=template.created_at.isoformat()
        )
        for template in templates
    ]

@router.get("/{template_id}", response_model=TemplateResponse)
async def get_template(
    template_id: str,
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    template = db.query(Project).filter(
        Project.id == template_id,
        Project.is_template == True
    ).first()
    
    if not template:
        raise HTTPException(status_code=404, detail="Template not found")
    
    # Check if user can access this template
    if not template.is_public and template.owner_id != current_user.id:
        raise HTTPException(status_code=403, detail="Access denied")
    
    return TemplateResponse(
        id=template.id,
        name=template.name,
        description=template.description,
        project_type=template.project_type,
        animation_style=template.animation_style or "default",
        duration=template.duration,
        resolution=template.resolution,
        fps=template.fps,
        thumbnail_url=template.thumbnail_url,
        preview_url=template.preview_url,
        tags=template.tags or [],
        is_public=template.is_public,
        created_at=template.created_at.isoformat()
    )

@router.post("/{template_id}/use")
async def use_template(
    template_id: str,
    name: str,
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    template = db.query(Project).filter(
        Project.id == template_id,
        Project.is_template == True
    ).first()
    
    if not template:
        raise HTTPException(status_code=404, detail="Template not found")
    
    # Check if user can access this template
    if not template.is_public and template.owner_id != current_user.id:
        raise HTTPException(status_code=403, detail="Access denied")
    
    # Create new project from template
    new_project = Project(
        name=name,
        description=template.description,
        project_type=template.project_type,
        animation_style=template.animation_style,
        duration=template.duration,
        resolution=template.resolution,
        fps=template.fps,
        project_data=template.project_data,
        owner_id=current_user.id
    )
    
    db.add(new_project)
    db.commit()
    db.refresh(new_project)
    
    return {
        "message": "Project created from template",
        "project_id": new_project.id
    }
