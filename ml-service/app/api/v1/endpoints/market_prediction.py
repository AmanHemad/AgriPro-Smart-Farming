from fastapi import APIRouter

router = APIRouter()


@router.get("/status")
def market_model_status():
    return {
        "module": "Market Price & Sales Prediction",
        "status": "pending_model_integration",
        "description": "ARIMA time-series model will be plugged in during the Market Prediction phase.",
    }

