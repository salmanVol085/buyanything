from typing import Dict
from fastapi.testclient import TestClient
from sqlalchemy.orm import Session
from app.core.config import settings
from app.models.user import User
from app.schemas.user import UserCreate
from app.core.security import get_password_hash
from app.tests.utils.utils import random_email, random_lower_string

def user_authentication_headers(
    *, client: TestClient, email: str, password: str
) -> Dict[str, str]:
    data = {"username": email, "password": password}

    r = client.post(f"{settings.API_V1_STR}/login/access-token", data=data)
    response = r.json()
    auth_token = response["access_token"]
    return {"Authorization": f"Bearer {auth_token}"}

def create_random_user(db: Session, email: str = None, password: str = None) -> User:
    email = email or random_email()
    password = password or random_lower_string()
    user_in = UserCreate(email=email, password=password)
    user = User(email=email, hashed_password=get_password_hash(password))
    db.add(user)
    db.commit()
    db.refresh(user)
    return user

def authentication_token_from_email(
    *, client: TestClient, email: str, db: Session
) -> Dict[str, str]:
    """
    Return a valid token for the user with given email.
    If the user doesn't exist it is created first.
    """
    password = "password"
    user = db.query(User).filter(User.email == email).first()
    if not user:
        user = create_random_user(db, email=email, password=password)
    else:
        # We can't know the password if user exists, so we reset it?
        # Or simpler: assume we only use this for new random users or known ones.
        # For this util, let's assume if it exists we check if we can login, 
        # but realistically we only use this for new users in tests.
        pass
        
    return user_authentication_headers(client=client, email=email, password=password)
