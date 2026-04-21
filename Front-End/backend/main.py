from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import numpy as np
import joblib
import os

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class StudentData(BaseModel):
    hours: float
    attendance: float
    assignments: float
    algorithm: str

@app.post("/predict")
async def predict_performance(data: StudentData):
    input_features = np.array([[data.hours, data.attendance, data.assignments]])
    result = {"status": "Unknown", "score": 0.0, "algorithm_used": data.algorithm}

    # Replace the mock logic below with actual model.predict() calls once your .pkl files are ready
    if data.algorithm == "Linear Regression":
        result["score"] = round(min(data.hours * 9.5, 100), 2) 
        result["status"] = "Pass" if result["score"] >= 40 else "Fail"
        
    elif data.algorithm in ["SVM", "Naïve Bayes", "ANN"]:
        mock_prediction = 1 if (data.hours > 4 and data.attendance > 65) else 0
        result["status"] = "Pass" if mock_prediction == 1 else "Fail"
        
    return result