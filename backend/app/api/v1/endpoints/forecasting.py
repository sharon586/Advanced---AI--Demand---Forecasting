import pandas as pd

from fastapi import APIRouter

from app.ml.predict import (
    linear_regression_forecast,
    random_forest_forecast,
    xgboost_forecast
)

router = APIRouter(
    prefix="/forecast",
    tags=["Forecasting"]
)


@router.get("/linear")
def forecast_linear():
    df = pd.DataFrame({
        "month": [1, 2, 3, 4, 5, 6],
        "sales": [100, 150, 200, 250, 300, 350]
    })

    prediction = linear_regression_forecast(df)

    return {
        "model": "Linear Regression",
        "prediction": prediction
    }


@router.get("/random-forest")
def forecast_rf():
    df = pd.DataFrame({
        "month": [1, 2, 3, 4, 5, 6],
        "sales": [100, 150, 200, 250, 300, 350]
    })

    prediction = random_forest_forecast(df)

    return {
        "model": "Random Forest",
        "prediction": prediction
    }


@router.get("/xgboost")
def forecast_xgb():
    df = pd.DataFrame({
        "month": [1, 2, 3, 4, 5, 6],
        "sales": [100, 150, 200, 250, 300, 350]
    })

    prediction = xgboost_forecast(df)

    return {
        "model": "XGBoost",
        "prediction": prediction
    }