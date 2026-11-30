
import React, { useState } from "react";
import "./App.css";

function App() {
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const calculateBMI = () => {
    const h = Number(height);
    const w = Number(weight);

    if (!height || !weight || h <= 0 || w <= 0) {
      setError("Please enter a valid height and weight.");
      setResult(null);
      return;
    }

    if (h < 50 || h > 250 || w < 10 || w > 500) {
      setError("Please enter a realistic height and weight.");
      setResult(null);
      return;
    }

    const heightInMeters = h / 100;
    const bmi = w / (heightInMeters * heightInMeters);

    let category = "";
    let status = "";

    if (bmi < 18.5) {
      category = "Underweight";
      status = "underweight";
    } else if (bmi < 25) {
      category = "Normal Weight";
      status = "normal";
    } else if (bmi < 30) {
      category = "Overweight";
      status = "overweight";
    } else {
      category = "Obese";
      status = "obese";
    }

    const minWeight = 18.5 * heightInMeters * heightInMeters;
    const maxWeight = 24.9 * heightInMeters * heightInMeters;

    setResult({
      bmi: bmi.toFixed(1),
      category,
      status,
      minWeight: minWeight.toFixed(1),
      maxWeight: maxWeight.toFixed(1)
    });

    setError("");
  };

  const resetCalculator = () => {
    setHeight("");
    setWeight("");
    setResult(null);
    setError("");
  };

  return (
    <div className="app-container">

      {/* Navigation */}
      <header className="navbar">
        <div className="logo">
          Fit<span>Check.</span>
        </div>

        <nav>
          <a href="#home">Home</a>
          <a href="#calculator">BMI Calculator</a>
          <a href="#about">About</a>
        </nav>

        <a href="#calculator" className="nav-button">
          Get Started
        </a>
      </header>

      {/* Hero Section */}
      <section className="hero" id="home">
        <div className="hero-content">
          <p className="tagline">YOUR HEALTH, YOUR PRIORITY</p>

          <h1>
            Understand Your Body.
            <span> Improve Your Health.</span>
          </h1>

          <p className="hero-description">
            Take the first step towards a healthier lifestyle.
            Calculate your Body Mass Index and understand your
            health category in seconds.
          </p>

          <a href="#calculator" className="hero-button">
            Calculate Your BMI →
          </a>
        </div>

        <div className="hero-decoration">
          <div className="health-circle">
            <span>HEALTH</span>
            <strong>100%</strong>
            <span>MATTERS</span>
          </div>
        </div>
      </section>

      {/* BMI Calculator */}
      <section className="calculator-section" id="calculator">

        <div className="section-heading">
          <p className="section-tag">BMI CALCULATOR</p>
          <h2>Know Your Numbers</h2>
          <p>
            Enter your height and weight to calculate your BMI.
          </p>
        </div>

        <div className="calculator-card">

          <div className="input-section">

            <div className="input-group">
              <label htmlFor="height">Height</label>

              <div className="input-wrapper">
                <input
                  id="height"
                  type="number"
                  placeholder="Enter your height"
                  value={height}
                  onChange={(e) => setHeight(e.target.value)}
                  min="50"
                  max="250"
                />
                <span>cm</span>
              </div>
            </div>

            <div className="input-group">
              <label htmlFor="weight">Weight</label>

              <div className="input-wrapper">
                <input
                  id="weight"
                  type="number"
                  placeholder="Enter your weight"
                  value={weight}
                  onChange={(e) => setWeight(e.target.value)}
                  min="10"
                  max="500"
                />
                <span>kg</span>
              </div>
            </div>

            {error && <p className="error-message">{error}</p>}

            <div className="button-group">
              <button className="calculate-btn" onClick={calculateBMI}>
                Calculate BMI
              </button>

              <button className="reset-btn" onClick={resetCalculator}>
                Reset
              </button>
            </div>

          </div>

          {/* Result Section */}
          <div className="result-section">

            {result ? (
              <div className="result-content">

                <p className="result-label">YOUR BMI RESULT</p>

                <h2 className="bmi-number">{result.bmi}</h2>

                <div className={`status-badge ${result.status}`}>
                  {result.category}
                </div>

                <p className="result-description">
                  Your BMI category is <strong>{result.category}</strong>.
                </p>

                <div className="healthy-range">
                  <h4>Healthy Weight Range</h4>
                  <p>
                    {result.minWeight} kg – {result.maxWeight} kg
                  </p>
                  <span>Estimated range for your entered height</span>
                </div>

              </div>
            ) : (
              <div className="empty-result">
                <div className="result-icon">♥</div>
                <h3>Your Results Will Appear Here</h3>
                <p>
                  Enter your height and weight, then click
                  Calculate BMI to see your result.
                </p>
              </div>
            )}

          </div>

        </div>

        {/* BMI Categories */}
        <div className="categories">
          <h3>Understanding BMI Categories</h3>

          <div className="category-grid">

            <div className="category-card under">
              <span>Below 18.5</span>
              <h4>Underweight</h4>
            </div>

            <div className="category-card normal">
              <span>18.5 – 24.9</span>
              <h4>Normal</h4>
            </div>

            <div className="category-card over">
              <span>25 – 29.9</span>
              <h4>Overweight</h4>
            </div>

            <div className="category-card obese">
              <span>30 and above</span>
              <h4>Obese</h4>
            </div>

          </div>
        </div>

      </section>

      {/* About */}
      <section className="about-section" id="about">
        <p className="section-tag">ABOUT BMI</p>
        <h2>Small Steps. Healthier Living.</h2>

        <p>
          Body Mass Index (BMI) is a screening measurement
          calculated using a person's height and weight.
          It helps identify weight categories that may indicate
          potential health risks.
        </p>

        <p className="disclaimer">
          Note: BMI is a screening tool, not a medical diagnosis.
          Individual health assessment may require additional factors.
          These adult BMI categories are not intended for children
          or teenagers.
        </p>
      </section>

      {/* Footer */}
      <footer className="footer">
        <h2>Fit<span>Check.</span></h2>

        <p>Your journey towards better health starts here.</p>

        <hr />

        <h4>Designed & Developed by Jayasree T S</h4>

        <p>Register Number: YOUR REGISTER NUMBER</p>

        <p className="copyright">
          © 2026 FitCheck. All Rights Reserved.
        </p>
      </footer>

    </div>
  );
}

export default App;
