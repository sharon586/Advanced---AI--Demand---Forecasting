import pandas as pd
from sklearn.linear_model import LinearRegression


def train_forecasting_model():
    data = {
        "month": [1, 2, 3, 4, 5],
        "sales": [100, 120, 140, 170, 200]
    }

    df = pd.DataFrame(data)

    X = df[["month"]]
    y = df["sales"]

    model = LinearRegression()

    model.fit(X, y)

    future = pd.DataFrame({"month": [6, 7, 8]})

    predictions = model.predict(future)

    return predictions.tolist()