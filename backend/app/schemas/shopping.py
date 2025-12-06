from typing import List, Optional
from pydantic import BaseModel
from app.schemas.product import Product, ProductVariant

# --- Cart Schemas ---
class CartItemBase(BaseModel):
    product_id: int
    variant_id: Optional[int] = None
    quantity: int = 1

class CartItemCreate(CartItemBase):
    pass

class CartItemUpdate(BaseModel):
    quantity: int

class CartItem(CartItemBase):
    id: int
    product: Product
    variant: Optional[ProductVariant] = None
    
    class Config:
        orm_mode = True

class Cart(BaseModel):
    id: int
    items: List[CartItem] = []
    
    class Config:
        orm_mode = True

# --- Wishlist Schemas ---
class WishlistItemBase(BaseModel):
    product_id: int

class WishlistItemCreate(WishlistItemBase):
    pass

class WishlistItem(WishlistItemBase):
    id: int
    product: Product
    
    class Config:
        orm_mode = True

class Wishlist(BaseModel):
    id: int
    items: List[WishlistItem] = []
    
    class Config:
        orm_mode = True

# --- Order Schemas ---
class OrderItemBase(BaseModel):
    product_id: int
    variant_id: Optional[int] = None
    quantity: int

class OrderItem(OrderItemBase):
    id: int
    price: float
    product: Product
    variant: Optional[ProductVariant] = None

    class Config:
        orm_mode = True

class OrderBase(BaseModel):
    shipping_address_id: Optional[int] = None
    payment_method: Optional[str] = "COD"

class OrderCreate(OrderBase):
    pass

class Order(OrderBase):
    id: int
    user_id: int
    status: str
    total_amount: float
    payment_status: str
    created_at: str # Serialized datetime
    items: List[OrderItem] = []
    
    class Config:
        orm_mode = True
