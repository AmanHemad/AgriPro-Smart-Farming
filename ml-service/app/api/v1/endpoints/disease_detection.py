from fastapi import APIRouter

router = APIRouter()


@router.get("/status")
def disease_model_status():
    return {
        "module": "Plant Leaf Disease Detection",
        "status": "pending_model_integration",
        "description": "EfficientNet / CNN weights will be plugged in during the Disease Detection phase.",
    }

