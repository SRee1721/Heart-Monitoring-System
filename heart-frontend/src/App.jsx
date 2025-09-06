

import "./index.css";
import React, { useState, useEffect } from "react";
import ECGPlot from "./components/ECGPlot";
import "./App.css";
import axios from "axios";
const Card = ({ title, content }) => (
  <div className="card">
    <h2>{title}</h2>
    <p>{content}</p>
  </div>
);

const diseases = [
  "Atrial fibrillation - AFIB",
  "Premature Atricular Contraction - PAC",
  "Premature Ventricular Contraction - PVC",
  "Myocardial Infarction - MI ",
];

function App() {
  const [page, setPage] = useState("home");
  const [data, setData] = useState(null);
  useEffect(() => {
    axios
      .get("http://localhost:5000/predictt")
      .then((response) => {
        console.log("Backend Response:", response.data);
        setData(response.data.prediction);
      })
      .catch((error) => {
        console.error("Error fetching from backend:", error);
      });
  }, []);

  return (
    <div className="container">
      <nav className="navbar">
        <button onClick={() => setPage("home")}>Home</button>
        <button onClick={() => setPage("visualise")}>Visualise</button>
      </nav>
      <h1 className="header">Heart Health Monitor</h1>

      {page === "home" && (
        <>
          <Card
            title="Importance of Heart"
            content="The heart circulates blood and delivers oxygen and nutrients to the body. Monitoring its health can prevent life-threatening conditions."
          />
          <Card
            title="What are ECG Signals?"
            content="ECG signals are electrical recordings of the heart’s activity and are key to identifying cardiac abnormalities."
          />
          <div className="card">
            <h2>Diseases Detected</h2>
            <div className="disease-list">
              {diseases.map((disease, idx) => (
                <div key={idx} className="disease-item">
                  {disease}
                </div>
              ))}
            </div>
          </div>
          {data && (
            <div className="card">
              <h2>Backend Response</h2>
              <p>{data}</p>
            </div>
          )}
        </>
      )}

      {page === "visualise" && <ECGPlot />}
    </div>
  );
}

export default App;
