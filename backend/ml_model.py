import joblib
import numpy as np

def predict_return(features):

    model = joblib.load("models/return.pkl")

    x = np.array([[
        features["roe"],
        features["pe"],
        features["growth"],
        features["debt"]
    ]])

    return model.predict(x)[0]


def risk_score(features):

    model = joblib.load("models/risk.pkl")

    x = np.array([[
        features["beta"],
        features["volatility"],
        features["debt"]
    ]])

    return model.predict_proba(x)[0][1]
