from pydantic import BaseModel, EmailStr


class UserRegister(BaseModel):
    username: str
    email: EmailStr
    password: str
    role: str = "Analyst"


class UserLogin(BaseModel):
    email: EmailStr
    password: str