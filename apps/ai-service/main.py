from fastapi import FastAPI
from pydantic import BaseModel
import random

# Dòng quan trọng nhất: Khởi tạo biến 'app'
app = FastAPI()

class TextRequest(BaseModel):
    text: str

@app.post("/predict")
def predict_sentiment(req: TextRequest):
    # Dummy AI logic
    sentiments = [
        {"label": "joy", "hexColor": "#FFD700", "score": 0.9},
        {"label": "anger", "hexColor": "#FF0000", "score": 0.8},
        {"label": "sadness", "hexColor": "#537895", "score": 0.7},
        {"label": "neutral", "hexColor": "#E0E0E0", "score": 0.5}
    ]
    return random.choice(sentiments)

@app.get("/")
def read_root():
    return {"message": "AI Service is running"}