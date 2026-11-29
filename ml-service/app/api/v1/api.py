from fastapi import APIRouter
from app.api.v1.endpoints import (
    health,
    crop_recommendation,
    disease_detection,
    preventive_alert,
    market_prediction,
)

api_router = APIRouter()

api_router.include_router(health.router, tags=["Health"])
api_router.include_router(crop_recommendation.router, prefix="/crop", tags=["Crop Recommendation"])
api_router.include_router(disease_detection.router, prefix="/disease", tags=["Disease Detection"])
api_router.include_router(preventive_alert.router, prefix="/preventive", tags=["Preventive Alerts"])
api_router.include_router(market_prediction.router, prefix="/market", tags=["Market Prediction"])

