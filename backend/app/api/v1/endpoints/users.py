from fastapi import APIRouter, Depends
from app.core.dependencies import role_required

router = APIRouter(
    prefix="/users",
    tags=["Users"]
)


@router.get("/")
def get_users():
    return {
        "users": [
            {"id": 1, "name": "Admin User"},
            {"id": 2, "name": "Analyst User"}
        ]
    }


@router.get("/admin")
def admin_only(
    current_user=Depends(role_required(["Admin"]))
):
    return {
        "message": "Welcome Admin"
    }