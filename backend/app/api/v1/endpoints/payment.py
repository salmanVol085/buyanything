from typing import Any
from fastapi import APIRouter, Depends, HTTPException, Body
from app.models.shopping import Order
from app.api import deps
from app.core.database import get_db
from sqlalchemy.orm import Session
from app.models.user import User

router = APIRouter()

@router.post("/process")
def process_payment(
    order_id: int = Body(..., embed=True),
    token: str = Body(..., embed=True), # Placeholder for Stripe token
    db: Session = Depends(get_db),
    current_user: User = Depends(deps.get_current_active_user),
) -> Any:
    """
    Mock payment processing.
    """
    order = db.query(Order).filter(Order.id == order_id, Order.user_id == current_user.id).first()
    if not order:
        raise HTTPException(status_code=404, detail="Order not found")
    
    if order.payment_status == "COMPLETED":
        return {"status": "success", "message": "Payment already completed"}

    # Mock success
    order.payment_status = "COMPLETED"
    order.status = "CONFIRMED"
    db.commit()
    
    return {"status": "success", "transaction_id": "mock_txn_12345"}
