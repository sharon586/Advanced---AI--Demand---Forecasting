import pandas as pd

from sklearn.linear_model import LinearRegression
from sklearn.ensemble import RandomForestRegressor

from xgboost import XGBRegressor


def linear_regression_forecast(df):
    X = df[["month"]]
    y = df["sales"]

    model = LinearRegression()
    model.fit(X, y)

    prediction = model.predict([[13]])

    return prediction.tolist()


def random_forest_forecast(df):
    X = df[["month"]]
    y = df["sales"]

    model = RandomForestRegressor()

    model.fit(X, y)

    prediction = model.predict([[13]])

    return prediction.tolist()


def xgboost_forecast(df):
    X = df[["month"]]
    y = df["sales"]

    model = XGBRegressor()

    model.fit(X, y)

    prediction = model.predict([[13]])

    return prediction.tolist()