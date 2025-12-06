from fastapi.testclient import TestClient
from sqlalchemy.orm import Session
from app.main import app
from app.core.config import settings
from app.tests.utils.utils import random_email, random_lower_string
from app.tests.utils.user import authentication_token_from_email, create_random_user
from app.models.product import Product
from app.models.shopping import Cart, CartItem

def test_create_order(
    client: TestClient, superuser_token_headers: dict, db: Session
) -> None:
    # 1. Create a user
    username = random_email()
    password = random_lower_string()
    user = create_random_user(db=db, email=username, password=password)
    username = random_email()
    password = random_lower_string()
    user = create_random_user(db=db, email=username, password=password)
    from app.tests.utils.user import user_authentication_headers
    user_token_headers = user_authentication_headers(
        client=client, email=username, password=password
    )
    
    # 2. Create a product
    product = Product(name="Test Product", slug="test-product", price=100.0, description="desc")
    db.add(product)
    db.commit()
    
    # 3. Add to Cart
    response = client.post(
        f"{settings.API_V1_STR}/cart/items",
        headers=user_token_headers,
        json={"product_id": product.id, "quantity": 2},
    )
    assert response.status_code == 200
    
    # 4. Checkout (Create Order)
    response = client.post(
        f"{settings.API_V1_STR}/orders/",
        headers=user_token_headers,
        json={
            "shipping_address_id": 1,
            "payment_method": "COD"
        },
    )
    if response.status_code != 200:
        print(f"DEBUG: Checkout failed: {response.text}")
    assert response.status_code == 200
    content = response.json()
    assert content["total_amount"] == 200.0
    assert content["status"] == "PENDING"
    
    # 5. Verify Cart Empty
    response = client.get(f"{settings.API_V1_STR}/cart/", headers=user_token_headers)
    assert len(response.json()["items"]) == 0

def test_admin_order_flow(
    client: TestClient, superuser_token_headers: dict, db: Session
) -> None:
    # 1. Get All Orders
    response = client.get(
        f"{settings.API_V1_STR}/orders/all/list",
        headers=superuser_token_headers,
    )
    assert response.status_code == 200
    assert isinstance(response.json(), list)
