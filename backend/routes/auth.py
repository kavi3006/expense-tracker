from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel
from sqlalchemy.orm import Session

from database import get_db
from models import User
from auth import (
    hash_password,
    verify_password,
    create_access_token
)

router = APIRouter(prefix="/auth")


class RegisterRequest(BaseModel):
    username: str
    email: str
    password: str


class LoginRequest(BaseModel):
    username: str | None = None
    email: str | None = None
    password: str


@router.post("/register")
def register(
    request: RegisterRequest,
    db: Session = Depends(get_db)
):
    existing_user = db.query(User).filter(User.email == request.email).first()
    if existing_user:
        raise HTTPException(status_code=400, detail="Email already registered")

    user = User(
        username=request.username,
        email=request.email,
        password=hash_password(request.password)
    )

    db.add(user)
    db.commit()

    return {"message": "User created"}


@router.post("/login")
def login(
    request: LoginRequest,
    db: Session = Depends(get_db)
):
    user = None
    if request.username:
        user = db.query(User).filter(
            User.username == request.username
        ).first()
    elif request.email:
        user = db.query(User).filter(
            User.email == request.email
        ).first()

    if not user:
        raise HTTPException(401, "Invalid credentials")

    if not verify_password(
        request.password,
        user.password
    ):
        raise HTTPException(401, "Invalid credentials")

    token = create_access_token(
        {"user_id": user.id}
    )

    return {"access_token": token}
