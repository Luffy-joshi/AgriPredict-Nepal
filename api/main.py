from fastapi.middleware.cors import CORSMiddleware
from fastapi import FastAPI
from pydantic import BaseModel, Field
import joblib
import pandas as pd
from pathlib import Path

app = FastAPI(title="AgriPredict Nepal API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://127.0.0.1:5500"],
    allow_credentials=False,
    allow_methods=["GET", "POST"],
    allow_headers=["Content-Type"],
)
# Locate and load our trained model
BASE_DIR = Path(__file__).resolve().parent.parent
MODEL_PATH = BASE_DIR / "models" / "tomato_price_rf.joblib"

model = joblib.load(MODEL_PATH)

# Create FastAPI application
app = FastAPI(title="AgriPredict Nepal API")


# Define and validate input data
class TomatoPriceInput(BaseModel):
    month_number: int = Field(ge=1, le=12)
    lag_1: float = Field(gt=0)


# Home endpoint
@app.get("/")
def home():
    return {
        "message": "Welcome to AgriPredict Nepal API"
    }


# Prediction endpoint
@app.post("/predict")
def predict_price(data: TomatoPriceInput):

    input_data = pd.DataFrame(
        [[data.month_number, data.lag_1]],
        columns=["Month_Number", "Lag_1"]
    )

    prediction = model.predict(input_data)[0]

    return {
        "predicted_price_npr_per_kg": round(float(prediction), 2)
    }
