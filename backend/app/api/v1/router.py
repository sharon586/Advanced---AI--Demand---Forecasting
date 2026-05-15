from fastapi import APIRouter

from app.api.v1.endpoints import (
    auth,
    datasets,
    forecasting,
    analytics
)

api_router = APIRouter()

api_router.include_router(auth.router)
api_router.include_router(datasets.router)
api_router.include_router(forecasting.router)
api_router.include_router(analytics.router)