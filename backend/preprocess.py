import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
from sklearn.linear_model import LinearRegression
import joblib

#load csv file
ds = pd.read_csv("dataset.csv")

#Filling missing values
ds["Area_sqft"] = ds["Area_sqft"].fillna(ds["Area_sqft"].mean())
ds["Bathrooms"] = ds["Bathrooms"].fillna(ds["Bathrooms"].mean())
ds["Age"] = ds["Age"].fillna(ds["Age"].median())
ds["Parking"] = ds["Parking"].fillna(ds["Parking"].mode()[0])

#Drop rows of NaN value in price column
ds = ds.dropna(subset=["Price"])

#Make inconsistent data correct
ds["Location"] = ds["Location"].str.strip().str.title()
ds["Parking"] = ds["Parking"].str.strip().str.title()
ds["Parking"] = ds["Parking"].map({
    "Yes":1,
    "No":0
})

#Encoding
location = pd.get_dummies(ds["Location"],dtype=int,drop_first=True)
ds = ds.drop("Location",axis=1)
ds = pd.concat([ds,location],axis=1)

#Drpoing unnecessary column
ds = ds.drop("House_ID", axis=1)

#splitting dataset as X and Y
x = ds.drop("Price", axis=1)
y = ds["Price"]

#splitting data for training and testing
x_train, x_test, y_train, y_test = train_test_split(x, y, test_size=0.2, random_state=42) 

#Fitting and Transforming data
scaler = StandardScaler()
x_train = scaler.fit_transform(x_train)
x_test = scaler.transform(x_test)

#Train the model
model = LinearRegression()
model.fit(x_train, y_train)

#Predict on test data
y_predict = model.predict(x_test)

#Save the model in pickel file
joblib.dump(model,"housepredict.pkl")
joblib.dump(scaler,"scaler.pkl")

