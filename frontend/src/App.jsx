import { useState, useEffect } from "react";
import "./styles/dashboard.css";
import DustbinCard from "./components/DustbinCard";
import MapView from "./components/MapView";
import axios from "axios";

function App() {

  const [bins, setBins] = useState([]);

  const fetchBins = async () => {
    try {
      const response = await axios.get("http://localhost:5000/bins");
      setBins(response.data);
    } catch (error) {
      console.error("Error fetching bins:", error);
    }
  };

  useEffect(() => {

    fetchBins();

    const interval = setInterval(() => {
      fetchBins();
    }, 5000); // refresh every 5 seconds

    return () => clearInterval(interval);

  }, []);

  const updateSensorData = () => {
    fetchBins(); // now just refresh data from backend
  };

  return (
    <div className="dashboard">

      <h1 className="title">Smart Dustbin Management Dashboard</h1>

      <button className="update-btn" onClick={updateSensorData}>
        Refresh Data
      </button>

      <div className="bin-container">

        {bins.map((bin) => (
          <DustbinCard
            key={bin.id}
            name={bin.name}
            level={bin.level}
          />
        ))}

      </div>

      <h2 style={{ marginTop: "40px" }}>Dustbin Locations</h2>

      <MapView bins={bins} />

    </div>
  );
}

export default App;