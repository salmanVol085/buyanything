from typing import Any
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.api import deps
from app.models.shopping import Cart, CartItem
from app.models.product import Product, ProductVariant
from app.schemas.shopping import Cart as CartSchema, CartItemCreate, CartItemUpdate
from app.core.database import get_db
from app.models.user import User

router = APIRouter()

@router.get("/", response_model=CartSchema)
def read_cart(
    db: Session = Depends(get_db),
    current_user: User = Depends(deps.get_current_active_user),
) -> Any:
    """
    Get current user's cart.
    """
    cart = db.query(Cart).filter(Cart.user_id == current_user.id).first()
    if not cart:
        # Create cart if not exists
        cart = Cart(user_id=current_user.id)
        db.add(cart)
        db.commit()
        db.refresh(cart)
    return cart

@router.post("/items", response_model=CartSchema)
def add_to_cart(
    *,
    db: Session = Depends(get_db),
    item_in: CartItemCreate,
    current_user: User = Depends(deps.get_current_active_user),
) -> Any:
    """
    Add item to cart.
    """
    cart = db.query(Cart).filter(Cart.user_id == current_user.id).first()
    if not cart:
        cart = Cart(user_id=current_user.id)
        db.add(cart)
        db.commit()
        db.refresh(cart)

    # Check product existence
    product = db.query(Product).filter(Product.id == item_in.product_id).first()
    if not product:
        raise HTTPException(status_code=404, detail="Product not found")

    # Check variant if provided
    if item_in.variant_id:
        variant = db.query(ProductVariant).filter(ProductVariant.id == item_in.variant_id).first()
        if not variant:
            raise HTTPException(status_code=404, detail="Variant not found")
        if variant.product_id != item_in.product_id:
             raise HTTPException(status_code=400, detail="Variant does not belong to this product")

    # Check if item already exists in cart
    existing_item = (
        db.query(CartItem)
        .filter(CartItem.cart_id == cart.id)
        .filter(CartItem.product_id == item_in.product_id)
        .filter(CartItem.variant_id == item_in.variant_id)
        .first()
    )

    if existing_item:
        existing_item.quantity += item_in.quantity
    else:
        new_item = CartItem(
            cart_id=cart.id,
            product_id=item_in.product_id,
            variant_id=item_in.variant_id,
            quantity=item_in.quantity,
        )
        db.add(new_item)

    db.commit()
    db.refresh(cart)
    return cart

@router.delete("/items/{item_id}", response_model=CartSchema)
def remove_from_cart(
    item_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(deps.get_current_active_user),
) -> Any:
    """
    Remove item from cart.
    """
    cart = db.query(Cart).filter(Cart.user_id == current_user.id).first()
    if not cart:
        raise HTTPException(status_code=404, detail="Cart not found")
    
    item = db.query(CartItem).filter(CartItem.id == item_id, CartItem.cart_id == cart.id).first()
    if not item:
        raise HTTPException(status_code=404, detail="Item not found in cart")
    
    db.delete(item)
    db.commit()
    db.refresh(cart)
    return cart
