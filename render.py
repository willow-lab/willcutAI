from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from pydantic import BaseModel
from typing import List, Optional

from app.core.database import get_db
from app.core.security import get_current_active_user
from app.models.user import User
from app.models.project import RenderJob

router = APIRouter()

class RenderJobCreate(BaseModel):
    project_id: str
    output_format: str  # mp4, aep, mogrt, drp, gltf, fbx
    resolution: str = "1920x1080"
    fps: int = 30
    quality: str = "high"  # low, medium, high

class RenderJobResponse(BaseModel):
    id: str
    project_id: str
    output_format: str
    resolution: str
    fps: int
    quality: str
    status: str
    progress: int
    output_url: Optional[str]
    error_message: Optional[str]
    created_at: str
    completed_at: Optional[str]

@router.post("/", response_model=RenderJobResponse)
async def create_render_job(
    render_data: RenderJobCreate,
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    # TODO: Validate project ownership
    # TODO: Check subscription limits
    
    render_job = RenderJob(
        project_id=render_data.project_id,
        user_id=current_user.id,
        output_format=render_data.output_format,
        resolution=render_data.resolution,
        fps=render_data.fps,
        quality=render_data.quality
    )
    
    db.add(render_job)
    db.commit()
    db.refresh(render_job)
    
    # TODO: Queue the render job with Celery
    
    return RenderJobResponse(
        id=render_job.id,
        project_id=render_job.project_id,
        output_format=render_job.output_format,
        resolution=render_job.resolution,
        fps=render_job.fps,
        quality=render_job.quality,
        status=render_job.status,
        progress=render_job.progress,
        output_url=render_job.output_url,
        error_message=render_job.error_message,
        created_at=render_job.created_at.isoformat(),
        completed_at=render_job.completed_at.isoformat() if render_job.completed_at else None
    )

@router.get("/", response_model=List[RenderJobResponse])
async def get_render_jobs(
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db),
    skip: int = 0,
    limit: int = 100
):
    render_jobs = db.query(RenderJob).filter(
        RenderJob.user_id == current_user.id
    ).offset(skip).limit(limit).all()
    
    return [
        RenderJobResponse(
            id=job.id,
            project_id=job.project_id,
            output_format=job.output_format,
            resolution=job.resolution,
            fps=job.fps,
            quality=job.quality,
            status=job.status,
            progress=job.progress,
            output_url=job.output_url,
            error_message=job.error_message,
            created_at=job.created_at.isoformat(),
            completed_at=job.completed_at.isoformat() if job.completed_at else None
        )
        for job in render_jobs
    ]

@router.get("/{job_id}", response_model=RenderJobResponse)
async def get_render_job(
    job_id: str,
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    render_job = db.query(RenderJob).filter(
        RenderJob.id == job_id,
        RenderJob.user_id == current_user.id
    ).first()
    
    if not render_job:
        raise HTTPException(status_code=404, detail="Render job not found")
    
    return RenderJobResponse(
        id=render_job.id,
        project_id=render_job.project_id,
        output_format=render_job.output_format,
        resolution=render_job.resolution,
        fps=render_job.fps,
        quality=render_job.quality,
        status=render_job.status,
        progress=render_job.progress,
        output_url=render_job.output_url,
        error_message=render_job.error_message,
        created_at=render_job.created_at.isoformat(),
        completed_at=render_job.completed_at.isoformat() if render_job.completed_at else None
    )

@router.delete("/{job_id}")
async def cancel_render_job(
    job_id: str,
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    render_job = db.query(RenderJob).filter(
        RenderJob.id == job_id,
        RenderJob.user_id == current_user.id
    ).first()
    
    if not render_job:
        raise HTTPException(status_code=404, detail="Render job not found")
    
    if render_job.status in ["completed", "failed"]:
        raise HTTPException(status_code=400, detail="Cannot cancel completed or failed job")
    
    # TODO: Cancel the job in the queue
    render_job.status = "cancelled"
    db.commit()
    
    return {"message": "Render job cancelled successfully"}
