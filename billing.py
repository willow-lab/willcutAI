from fastapi import APIRouter, Depends, HTTPException, status, Request
from sqlalchemy.orm import Session
from pydantic import BaseModel
from typing import Optional
import stripe

from app.core.config import settings
from app.core.database import get_db
from app.core.security import get_current_active_user
from app.models.user import User

router = APIRouter()

# Configure Stripe
stripe.api_key = settings.STRIPE_SECRET_KEY

class CreateCheckoutSession(BaseModel):
    price_id: str
    success_url: str
    cancel_url: str

class SubscriptionResponse(BaseModel):
    id: str
    status: str
    current_period_end: Optional[str]
    cancel_at_period_end: bool
    plan: str

@router.post("/create-checkout-session")
async def create_checkout_session(
    checkout_data: CreateCheckoutSession,
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    try:
        checkout_session = stripe.checkout.Session.create(
            customer_email=current_user.email,
            line_items=[
                {
                    "price": checkout_data.price_id,
                    "quantity": 1,
                },
            ],
            mode="subscription",
            success_url=checkout_data.success_url,
            cancel_url=checkout_data.cancel_url,
            metadata={
                "user_id": current_user.id
            }
        )
        
        return {"session_id": checkout_session.id, "url": checkout_session.url}
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

@router.post("/create-portal-session")
async def create_portal_session(
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    if not current_user.stripe_customer_id:
        raise HTTPException(status_code=400, detail="No subscription found")
    
    try:
        portal_session = stripe.billing_portal.Session.create(
            customer=current_user.stripe_customer_id,
            return_url="https://willcut.ai/account"
        )
        
        return {"url": portal_session.url}
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

@router.get("/subscription", response_model=SubscriptionResponse)
async def get_subscription(
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    if not current_user.stripe_subscription_id:
        return SubscriptionResponse(
            id="",
            status="inactive",
            current_period_end=None,
            cancel_at_period_end=False,
            plan="free"
        )
    
    try:
        subscription = stripe.Subscription.retrieve(current_user.stripe_subscription_id)
        
        return SubscriptionResponse(
            id=subscription.id,
            status=subscription.status,
            current_period_end=subscription.current_period_end,
            cancel_at_period_end=subscription.cancel_at_period_end,
            plan=subscription.items.data[0].price.id if subscription.items.data else "unknown"
        )
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

@router.post("/webhook")
async def stripe_webhook(request: Request, db: Session = Depends(get_db)):
    payload = await request.body()
    sig_header = request.headers.get("stripe-signature")
    
    try:
        event = stripe.Webhook.construct_event(
            payload, sig_header, settings.STRIPE_WEBHOOK_SECRET
        )
    except ValueError:
        raise HTTPException(status_code=400, detail="Invalid payload")
    except stripe.error.SignatureVerificationError:
        raise HTTPException(status_code=400, detail="Invalid signature")
    
    # Handle the event
    if event["type"] == "checkout.session.completed":
        session = event["data"]["object"]
        user_id = session["metadata"]["user_id"]
        
        # Update user with Stripe customer ID
        user = db.query(User).filter(User.id == user_id).first()
        if user:
            user.stripe_customer_id = session["customer"]
            db.commit()
    
    elif event["type"] == "customer.subscription.created":
        subscription = event["data"]["object"]
        user = db.query(User).filter(User.stripe_customer_id == subscription["customer"]).first()
        if user:
            user.stripe_subscription_id = subscription["id"]
            user.subscription_tier = "pro" if "pro" in subscription["items"]["data"][0]["price"]["id"] else "team"
            db.commit()
    
    elif event["type"] == "customer.subscription.updated":
        subscription = event["data"]["object"]
        user = db.query(User).filter(User.stripe_customer_id == subscription["customer"]).first()
        if user:
            user.subscription_tier = "pro" if "pro" in subscription["items"]["data"][0]["price"]["id"] else "team"
            db.commit()
    
    elif event["type"] == "customer.subscription.deleted":
        subscription = event["data"]["object"]
        user = db.query(User).filter(User.stripe_customer_id == subscription["customer"]).first()
        if user:
            user.subscription_tier = "free"
            user.stripe_subscription_id = None
            db.commit()
    
    return {"status": "success"}
