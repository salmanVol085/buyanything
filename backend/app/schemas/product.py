from typing import List, Optional
from pydantic import BaseModel

# --- Category Schemas ---
class CategoryBase(BaseModel):
    name: str
    slug: str
    parent_id: Optional[int] = None
    image: Optional[str] = None

class CategoryCreate(CategoryBase):
    pass

class CategoryUpdate(CategoryBase):
    pass

class Category(CategoryBase):
    id: int
    
    class Config:
        orm_mode = True

# --- Brand Schemas ---
class BrandBase(BaseModel):
    name: str
    slug: str
    logo: Optional[str] = None

class BrandCreate(BrandBase):
    pass

class BrandUpdate(BrandBase):
    pass

class Brand(BrandBase):
    id: int
    
    class Config:
        orm_mode = True

# --- Product Image Schemas ---
class ProductImageBase(BaseModel):
    image_url: str
    is_primary: Optional[bool] = False

class ProductImageCreate(ProductImageBase):
    pass

class ProductImage(ProductImageBase):
    id: int
    product_id: int
    
    class Config:
        orm_mode = True

# --- Product Variant Schemas ---
class ProductVariantBase(BaseModel):
    size: Optional[str] = None
    color: Optional[str] = None
    stock_quantity: int = 0
    sku: Optional[str] = None
    price_adjustment: float = 0.0

class ProductVariantCreate(ProductVariantBase):
    pass

class ProductVariant(ProductVariantBase):
    id: int
    product_id: int
    
    class Config:
        orm_mode = True

# --- Product Schemas ---
class ProductBase(BaseModel):
    name: str
    slug: str
    description: Optional[str] = None
    price: float
    discount_price: Optional[float] = None
    category_id: Optional[int] = None
    brand_id: Optional[int] = None
    is_active: Optional[bool] = True
    is_featured: Optional[bool] = False
    sku: Optional[str] = None

class ProductCreate(ProductBase):
    variants: Optional[List[ProductVariantCreate]] = []
    images: Optional[List[ProductImageCreate]] = []

class ProductUpdate(ProductBase):
    pass

class Product(ProductBase):
    id: int
    created_at: Optional[str] = None # Datetime serialized as string
    updated_at: Optional[str] = None
    
    category: Optional[Category] = None
    brand: Optional[Brand] = None
    variants: List[ProductVariant] = []
    images: List[ProductImage] = []
    
    class Config:
        orm_mode = True
