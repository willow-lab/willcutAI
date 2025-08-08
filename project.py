from sqlalchemy import Column, String, DateTime, Integer, ForeignKey, Text, JSON, Boolean
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from app.core.database import Base
import uuid

class Project(Base):
    __tablename__ = "projects"
    
    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    name = Column(String, nullable=False)
    description = Column(Text, nullable=True)
    project_type = Column(String, nullable=False)  # 2d, 3d
    animation_style = Column(String, nullable=True)  # gadzhi, cinematic, etc.
    duration = Column(Integer, default=15)  # in seconds
    resolution = Column(String, default="1920x1080")
    fps = Column(Integer, default=30)
    
    # Project data (JSON)
    project_data = Column(JSON, nullable=True)  # Timeline, layers, keyframes, assets
    
    # File paths
    preview_url = Column(String, nullable=True)
    thumbnail_url = Column(String, nullable=True)
    
    # Metadata
    is_public = Column(Boolean, default=False)
    is_template = Column(Boolean, default=False)
    tags = Column(JSON, default=list)
    
    # Relationships
    owner_id = Column(String, ForeignKey("users.id"), nullable=False)
    owner = relationship("User", back_populates="projects")
    
    team_id = Column(String, ForeignKey("teams.id"), nullable=True)
    team = relationship("Team", back_populates="projects")
    
    assets = relationship("Asset", back_populates="project")
    render_jobs = relationship("RenderJob", back_populates="project")
    
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())
    
    def __repr__(self):
        return f"<Project(id={self.id}, name={self.name}, type={self.project_type})>"

class Asset(Base):
    __tablename__ = "assets"
    
    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    name = Column(String, nullable=False)
    asset_type = Column(String, nullable=False)  # image, video, audio, 3d_model
    file_url = Column(String, nullable=False)
    file_size = Column(Integer, nullable=False)  # in bytes
    mime_type = Column(String, nullable=False)
    metadata = Column(JSON, nullable=True)  # Dimensions, duration, etc.
    
    # Relationships
    project_id = Column(String, ForeignKey("projects.id"), nullable=False)
    project = relationship("Project", back_populates="assets")
    
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    
    def __repr__(self):
        return f"<Asset(id={self.id}, name={self.name}, type={self.asset_type})>"

class RenderJob(Base):
    __tablename__ = "render_jobs"
    
    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    project_id = Column(String, ForeignKey("projects.id"), nullable=False)
    user_id = Column(String, ForeignKey("users.id"), nullable=False)
    
    # Render settings
    output_format = Column(String, nullable=False)  # mp4, aep, mogrt, drp, gltf, fbx
    resolution = Column(String, nullable=False)
    fps = Column(Integer, nullable=False)
    quality = Column(String, default="high")  # low, medium, high
    
    # Status
    status = Column(String, default="pending")  # pending, processing, completed, failed
    progress = Column(Integer, default=0)  # 0-100
    
    # Output
    output_url = Column(String, nullable=True)
    error_message = Column(Text, nullable=True)
    
    # Relationships
    project = relationship("Project", back_populates="render_jobs")
    user = relationship("User", back_populates="render_jobs")
    
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    completed_at = Column(DateTime(timezone=True), nullable=True)
    
    def __repr__(self):
        return f"<RenderJob(id={self.id}, status={self.status}, format={self.output_format})>"
