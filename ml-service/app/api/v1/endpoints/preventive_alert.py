from fastapi import APIRouter

router = APIRouter()


@router.get("/status")
def preventive_model_status():
    return {
        "module": "Preventive Disease Risk Warning",
        "status": "pending_model_integration",
        "description": "LSTM climate-to-disease risk model will be plugged in during the Preventive phase.",
    }

