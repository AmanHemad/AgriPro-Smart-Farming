from fastapi import APIRouter

router = APIRouter()


@router.get("/status")
def crop_model_status():
    return {
        "module": "Crop Recommendation",
        "status": "pending_model_integration",
        "description": "Model weights and inference pipeline will be plugged in during the Crop Selection phase.",
    }

