from fastapi import APIRouter

router = APIRouter(
    prefix="/reports",
    tags=["Reports"]
)


@router.get("/sales")
def sales_report():
    return {
        "report": "Monthly Sales Report",
        "status": "generated"
    }


@router.get("/forecast")
def forecast_report():
    return {
        "report": "Forecast Report",
        "status": "generated"
    }