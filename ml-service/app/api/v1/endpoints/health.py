from fastapi import APIRouter
from app.core.config import settings
from datetime import datetime

router = APIRouter()


@router.get("/health", summary="ML Service Health Check")
def health_check():
    return {
        "service": settings.PROJECT_NAME,
        "status": "healthy",
        "version": settings.VERSION,
        "environment": settings.ENVIRONMENT,
        "timestamp": datetime.utcnow().isoformat(),
        "models": {
            "crop_recommendation": "ready_for_integration",
            "disease_detection": "ready_for_integration",
            "preventive_disease_alert": "ready_for_integration",
            "market_price_prediction": "ready_for_integration",
        },
    }

