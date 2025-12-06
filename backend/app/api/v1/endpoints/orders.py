from typing import Any, List
from fastapi import APIRouter, Depends, HTTPException, Body
from sqlalchemy.orm import Session

from app.api import deps
from app.models.shopping import Order, OrderItem, Cart, CartItem, OrderStatus
from app.models.product import Product, ProductVariant
from app.schemas.shopping import Order as OrderSchema, OrderCreate
from app.core.database import get_db
from app.models.user import User

router = APIRouter()

@router.post("/", response_model=OrderSchema)
def create_order(
    *,
    db: Session = Depends(get_db),
    order_in: OrderCreate,
    current_user: User = Depends(deps.get_current_active_user),
) -> Any:
    """
    Create new order from current cart.
    """
    # Get user cart
    cart = db.query(Cart).filter(Cart.user_id == current_user.id).first()
    if not cart or not cart.items:
        raise HTTPException(status_code=400, detail="Cart is empty")
    
    # Calculate total
    total_amount = 0.0
    order_items = []
    
    for item in cart.items:
        product_price = item.product.price
        if item.variant:
             # Logic to adjust price based on variant if needed
             # Simplified: assuming variant doesn't drastically change price logic here
             # or price is on product for now
             pass
             
        item_total = product_price * item.quantity
        total_amount += item_total
        
        order_item = OrderItem(
            product_id=item.product_id,
            variant_id=item.variant_id,
            quantity=item.quantity,
            price=product_price
        )
        order_items.append(order_item)
    
    # Create Order
    db_order = Order(
        user_id=current_user.id,
        status=OrderStatus.PENDING,
        total_amount=total_amount,
        shipping_address_id=order_in.shipping_address_id,
        payment_method=order_in.payment_method,
        payment_status="PENDING"
    )
    db.add(db_order)
    db.commit()
    db.refresh(db_order)
    
    # Add items to order
    for item in order_items:
        item.order_id = db_order.id
        db.add(item)
        
    # Clear Cart
    for item in cart.items:
        db.delete(item)
        
    db.commit()
    db.refresh(db_order)
    return db_order

@router.get("/", response_model=List[OrderSchema])
def read_orders(
    db: Session = Depends(get_db),
    skip: int = 0,
    limit: int = 100,
    current_user: User = Depends(deps.get_current_active_user),
) -> Any:
    """
    Retrieve current user's orders.
    """
    orders = db.query(Order).filter(Order.user_id == current_user.id).offset(skip).limit(limit).all()
    return orders

@router.get("/{order_id}", response_model=OrderSchema)
def read_order(
    order_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(deps.get_current_active_user),
) -> Any:
    """
    Get order by ID.
    """
    order = db.query(Order).filter(Order.id == order_id, Order.user_id == current_user.id).first()
    if not order:
        raise HTTPException(status_code=404, detail="Order not found")
    return order

@router.get("/all/list", response_model=List[OrderSchema])
def read_all_orders_admin(
    db: Session = Depends(get_db),
    skip: int = 0,
    limit: int = 100,
    current_user: User = Depends(deps.get_current_active_superuser),
) -> Any:
    """
    Retrieve all orders (Admin only).
    """
    orders = db.query(Order).offset(skip).limit(limit).all()
    return orders

@router.put("/{order_id}/status", response_model=OrderSchema)
def update_order_status(
    order_id: int,
    status: str = Body(..., embed=True),
    db: Session = Depends(get_db),
    current_user: User = Depends(deps.get_current_active_superuser),
) -> Any:
    """
    Update order status (Admin only).
    """
    order = db.query(Order).filter(Order.id == order_id).first()
    if not order:
        raise HTTPException(status_code=404, detail="Order not found")
    
    order.status = status
    db.commit()
    db.refresh(order)
    return order
