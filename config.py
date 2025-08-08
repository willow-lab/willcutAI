from pydantic_settings import BaseSettings
from typing import List, Optional
import os

class Settings(BaseSettings):
    # App Settings
    APP_NAME: str = "WillCutAI"
    APP_VERSION: str = "1.0.0"
    DEBUG: bool = True
    
    # Database
    DATABASE_URL: str = "postgresql://user:password@localhost/willocutai"
    
    # Redis
    REDIS_URL: str = "redis://localhost:6379"
    
    # JWT
    JWT_SECRET: str = "your-super-secret-jwt-key-change-this-in-production"
    JWT_ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 30
    
    # Stripe
    STRIPE_SECRET_KEY: str = "sk_test_your_stripe_secret_key"
    STRIPE_WEBHOOK_SECRET: str = "whsec_your_webhook_secret"
    STRIPE_PRICE_ID_FREE: str = "price_free_tier"
    STRIPE_PRICE_ID_PRO: str = "price_pro_tier"
    STRIPE_PRICE_ID_TEAM: str = "price_team_tier"
    
    # AWS S3
    AWS_ACCESS_KEY_ID: Optional[str] = None
    AWS_SECRET_ACCESS_KEY: Optional[str] = None
    AWS_S3_BUCKET: str = "willocutai-assets"
    AWS_REGION: str = "us-east-1"
    
    # OAuth
    GOOGLE_CLIENT_ID: Optional[str] = None
    GOOGLE_CLIENT_SECRET: Optional[str] = None
    GITHUB_CLIENT_ID: Optional[str] = None
    GITHUB_CLIENT_SECRET: Optional[str] = None
    
    # CORS
    CORS_ORIGINS: List[str] = ["http://localhost:3000", "https://willcut.ai"]
    
    # File Upload
    MAX_FILE_SIZE: str = "100MB"
    ALLOWED_IMAGE_TYPES: str = "image/jpeg,image/png,image/gif,image/webp"
    ALLOWED_VIDEO_TYPES: str = "video/mp4,video/avi,video/mov,video/wmv"
    ALLOWED_3D_TYPES: str = "model/gltf-binary,model/gltf+json,application/octet-stream"
    
    # Rendering
    RENDER_QUEUE_SIZE: int = 10
    MAX_RENDER_TIME: int = 300
    BLENDER_PATH: str = "/usr/bin/blender"
    AE_SCRIPT_PATH: str = "/path/to/ae/scripts"
    RESOLVE_SCRIPT_PATH: str = "/path/to/resolve/scripts"
    
    class Config:
        env_file = ".env"
        case_sensitive = True

settings = Settings()
