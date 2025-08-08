from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from pydantic import BaseModel
from typing import Optional

from app.core.database import get_db
from app.core.security import get_current_active_user
from app.models.user import User, Team, TeamMember

router = APIRouter()

class UserProfile(BaseModel):
    id: str
    email: str
    username: str
    full_name: Optional[str]
    avatar_url: Optional[str]
    subscription_tier: str
    storage_used: int
    storage_limit: int
    created_at: str

class UserUpdate(BaseModel):
    full_name: Optional[str] = None
    avatar_url: Optional[str] = None

@router.get("/me", response_model=UserProfile)
async def get_current_user_profile(
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    return UserProfile(
        id=current_user.id,
        email=current_user.email,
        username=current_user.username,
        full_name=current_user.full_name,
        avatar_url=current_user.avatar_url,
        subscription_tier=current_user.subscription_tier,
        storage_used=current_user.storage_used,
        storage_limit=current_user.storage_limit,
        created_at=current_user.created_at.isoformat()
    )

@router.put("/me", response_model=UserProfile)
async def update_current_user_profile(
    user_update: UserUpdate,
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    if user_update.full_name is not None:
        current_user.full_name = user_update.full_name
    if user_update.avatar_url is not None:
        current_user.avatar_url = user_update.avatar_url
    
    db.commit()
    db.refresh(current_user)
    
    return UserProfile(
        id=current_user.id,
        email=current_user.email,
        username=current_user.username,
        full_name=current_user.full_name,
        avatar_url=current_user.avatar_url,
        subscription_tier=current_user.subscription_tier,
        storage_used=current_user.storage_used,
        storage_limit=current_user.storage_limit,
        created_at=current_user.created_at.isoformat()
    )

# Team management endpoints
class TeamCreate(BaseModel):
    name: str
    description: Optional[str] = None

class TeamResponse(BaseModel):
    id: str
    name: str
    description: Optional[str]
    owner_id: str
    max_members: int
    member_count: int
    created_at: str

@router.post("/teams", response_model=TeamResponse)
async def create_team(
    team_data: TeamCreate,
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    if current_user.subscription_tier != "team":
        raise HTTPException(status_code=403, detail="Team subscription required")
    
    team = Team(
        name=team_data.name,
        description=team_data.description,
        owner_id=current_user.id
    )
    
    db.add(team)
    db.commit()
    db.refresh(team)
    
    # Add owner as team member
    team_member = TeamMember(
        team_id=team.id,
        user_id=current_user.id,
        role="owner"
    )
    db.add(team_member)
    db.commit()
    
    return TeamResponse(
        id=team.id,
        name=team.name,
        description=team.description,
        owner_id=team.owner_id,
        max_members=team.max_members,
        member_count=1,
        created_at=team.created_at.isoformat()
    )

@router.get("/teams", response_model=list[TeamResponse])
async def get_user_teams(
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    # Get teams where user is a member
    team_memberships = db.query(TeamMember).filter(
        TeamMember.user_id == current_user.id
    ).all()
    
    teams = []
    for membership in team_memberships:
        team = db.query(Team).filter(Team.id == membership.team_id).first()
        if team:
            member_count = db.query(TeamMember).filter(TeamMember.team_id == team.id).count()
            teams.append(TeamResponse(
                id=team.id,
                name=team.name,
                description=team.description,
                owner_id=team.owner_id,
                max_members=team.max_members,
                member_count=member_count,
                created_at=team.created_at.isoformat()
            ))
    
    return teams
