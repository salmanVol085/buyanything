from typing import Any, List
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.api import deps
from app.models.shopping import Wishlist, WishlistItem
from app.models.product import Product
from app.schemas.shopping import Wishlist as WishlistSchema, WishlistItemCreate
from app.core.database import get_db
from app.models.user import User

router = APIRouter()

@router.get("/", response_model=WishlistSchema)
def read_wishlist(
    db: Session = Depends(get_db),
    current_user: User = Depends(deps.get_current_active_user),
) -> Any:
    """
    Get current user's wishlist.
    """
    wishlist = db.query(Wishlist).filter(Wishlist.user_id == current_user.id).first()
    if not wishlist:
        wishlist = Wishlist(user_id=current_user.id)
        db.add(wishlist)
        db.commit()
        db.refresh(wishlist)
    return wishlist

@router.post("/toggle", response_model=WishlistSchema)
def toggle_wishlist_item(
    *,
    db: Session = Depends(get_db),
    item_in: WishlistItemCreate,
    current_user: User = Depends(deps.get_current_active_user),
) -> Any:
    """
    Add or remove item from wishlist.
    """
    wishlist = db.query(Wishlist).filter(Wishlist.user_id == current_user.id).first()
    if not wishlist:
        wishlist = Wishlist(user_id=current_user.id)
        db.add(wishlist)
        db.commit()
        db.refresh(wishlist)

    # Check product existence
    product = db.query(Product).filter(Product.id == item_in.product_id).first()
    if not product:
        raise HTTPException(status_code=404, detail="Product not found")

    existing_item = (
        db.query(WishlistItem)
        .filter(WishlistItem.wishlist_id == wishlist.id)
        .filter(WishlistItem.product_id == item_in.product_id)
        .first()
    )

    if existing_item:
        db.delete(existing_item)
    else:
        new_item = WishlistItem(
            wishlist_id=wishlist.id,
            product_id=item_in.product_id,
        )
        db.add(new_item)

    db.commit()
    db.refresh(wishlist)
    return wishlist
