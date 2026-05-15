from fastapi import APIRouter

router = APIRouter(
    prefix="/analytics",
    tags=["Analytics"]
)


@router.get("/sales-trends")
def sales_trends():
    return {
        "trend": "Sales increasing by 15%"
    }


@router.get("/demand-growth")
def demand_growth():
    return {
        "growth": "Demand growth is 22%"
    }


@router.get("/monthly-forecast")
def monthly_forecast():
    return {
        "forecast": "Expected sales next month: 5000"
    }


@router.get("/stock-alerts")
def stock_alerts():
    return {
        "alert": "Low stock detected"
    }