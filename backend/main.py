from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi import HTTPException
import joblib 
from pydantic import BaseModel
import time

#Start FastAPI 
app = FastAPI()

#Give Permission to all ports
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000","https://ai-house-price-prediction-three.vercel.app/"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

#create class to accept json input
class House(BaseModel):
    area: float
    bedroom: int
    bathroom: int
    age: int
    parking: str
    location: str

#load trained pkl files
model = joblib.load("housepredict.pkl")
scaler = joblib.load("scaler.pkl")

#create api gateway to get data and return output
@app.post("/predict")
def predict(house: House):
    time.sleep(3)
    try:
        if house.parking=="Yes":
            parking = 1
        else:
            parking = 0

        hubli = 0
        mangalore = 0
        mysore = 0

        if house.location=="Hubli":
            hubli = 1
        elif house.location=="Mangalore":
            mangalore = 1
        elif house.location=="Mysore":
            mysore = 1

        data = [[
            house.area,
            house.bedroom,
            house.bathroom,
            house.age,
            parking,
            hubli,
            mangalore,
            mysore
        ]]

        data = scaler.transform(data)

        prediction = model.predict(data)

        print(prediction)

        return{
            "predicted_price":int(prediction[0])
        }
    except Exception as e:
        raise HTTPException(
            status_code=500,
            details=str(e)
        )