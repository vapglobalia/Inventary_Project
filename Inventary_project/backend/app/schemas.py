from pydantic import BaseModel, Field
from typing import Optional
from .models import UserRole


class UserBase(BaseModel):
    username: str
    role: UserRole


class UserCreate(UserBase):
    password: str


class UserResponse(UserBase):
    id: int

    class Config:
        from_attributes = True


class Token(BaseModel):
    access_token: str
    token_type: str


class TokenData(BaseModel):
    username: Optional[str] = None
    role: Optional[UserRole] = None


class ProductBase(BaseModel):
    name: str
    price: float = Field(gt=0)
    quantity: int = Field(ge=0)


class ProductCreate(ProductBase):
    pass


class ProductUpdate(BaseModel):
    name: Optional[str] = None
    price: Optional[float] = Field(gt=0, default=None)
    quantity: Optional[int] = Field(ge=0, default=None)


class ProductResponse(ProductBase):
    id: int

    class Config:
        from_attributes = True
