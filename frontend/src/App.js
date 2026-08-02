import './App.css';
import { useState } from 'react';
import house from './images/house.jpg'

function App() {

  const [area, setArea] = useState("");
  const [bedroom, setBedroom] = useState("");
  const [bathroom, setBathroom] = useState("");
  const [age, setAge] = useState("");
  const [parking, setParking] = useState("");
  const [location, setLocation] = useState("");
  const [price, setPrice] = useState("");
  const[prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleReset = ()=>{
    setArea("");
    setBedroom("");
    setBathroom("");
    setAge("");
    setParking("");
    setLocation("");
  }
  

  const handleSubmit = async (e)=>{
    e.preventDefault();
    try{
    setLoading(true);
    const response = await fetch("https://ai-house-price-prediction-egfn.onrender.com/predict",{
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        area, bedroom, bathroom, age, parking, location
      })
    });
    
    const result = await response.json();
    console.log(result);
    if(response.ok){
      setPrediction({
        area,
        bedroom,
        bathroom,
        age,
        parking,
        location
      });
      setPrice(result.predicted_price);
      setLoading(false);
      handleReset();
    }
    else{
      setLoading(false);
      alert("Prediction Failed Try Again")
    }
  } catch (error){
    setLoading(false);
    console.error(error);
    alert("Unable to connect to the server.")
  }
};

  return (
    <>
    <div className="container">
      <div className="heading">
        <h1>House Price Prediction</h1>
        <p>Predict accurate property prices using Machine Learning</p>
      </div>
        <div className="inner-container">

          <div className="left-panel">
            <form onSubmit={handleSubmit}>
              <h2>Enter House Details</h2>
            <div className="input-group">
              <label>Area(sqft)</label>
              <input type="number" value={area} onChange={(e)=>setArea(e.target.value)} required/>
            </div>
    
            <div className="input-group">
              <label>Bedrooms</label>
              <input type="number" value={bedroom} onChange={(e)=>setBedroom(e.target.value)} required/>
            </div>

            <div className="input-group">
              <label>Bathrooms</label>
              <input type="number" value={bathroom} onChange={(e)=>setBathroom(e.target.value)} required/>
            </div>

            <div className="input-group">
              <label>House Age(years)</label>
              <input type="number" value={age} onChange={(e)=>setAge(e.target.value)} required/>
            </div>

            <div className="input-group">
              <label>Parking</label>
              <select value={parking} onChange={(e)=>setParking(e.target.value)}>
                <option value="">Select Parking</option>
                <option value="Yes">Yes</option>
                <option value="No">No</option>
              </select>
            </div>

            <div className="input-group">
              <label>Location</label>
              <select value={location} onChange={(e)=>setLocation(e.target.value)}>
                <option value="">Select Location</option>
                <option value="Bangalore">Bangalore</option>
                <option value="Mysore">Mysore</option>
                <option value="Hubli">Hubli</option>
                <option value="Mangalore">Mangalore</option>
              </select>
            </div>
            <div className="btn-sec">
              <button type="submit" disabled={loading}>
                {loading ? "Predicting..." : "Predict"}
                </button>
              <button type="button" onClick={handleReset}>Reset</button>
            </div>
            </form>
          </div>

          <div className="right-panel">
            <div className="image-box">
              <img src={house} alt="house" />
            </div>
            <div className="price-box">
              <h3>Estimated Price</h3>
              <h1>
                {price ? `₹ ${Number(price).toLocaleString("en-IN")}` : "--"}
              </h1>
            </div>
            <div className="data-box">
              <h3>Prediction Summary</h3>
              <p><b>Area :</b> {prediction?.area || "--"} sqft</p>
              <p><b>Bedrooms :</b> {prediction?.bedroom || "--"}</p>
              <p><b>Bathrooms :</b> {prediction?.bathroom || "--"}</p>
              <p><b>Age :</b> {prediction?.age || "--"}</p>
              <p><b>Parking :</b> {prediction?.parking || "--"}</p>
              <p><b>Location :</b> {prediction?.location || "--"}</p>
            </div>
          </div>

        </div>
    </div>
    </>
  );
}

export default App;
