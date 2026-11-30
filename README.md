# Ex06 BMI Calculator
## Date: 30/11/16

## AIM
To create a BMI calculator using React Router 

## ALGORITHM
### STEP 1 State Initialization
Manage the current page (Home or Calculator) using React Router.

### STEP 2 User Input
Accept weight and height inputs from the user.

### STEP 3 BMI Calculation
Calculate the BMI based on user input.

### STEP 4 Categorization
Classify the BMI result into categories (Underweight, Normal weight, Overweight, Obesity).

### STEP 5 Navigation
Navigate between pages using React Router.

## PROGRAM
App.jsx
```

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

```
App.css
```

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
}

body {
  font-family: Arial, sans-serif;
  color: #26352f;
  background: #f6f9f6;
}

a {
  text-decoration: none;
}

/* NAVBAR */

.navbar {
  height: 75px;
  padding: 0 9%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: #ffffff;
}

.logo {
  font-size: 27px;
  font-weight: bold;
  color: #173c30;
}

.logo span,
.footer h2 span {
  color: #52a77c;
}

.navbar nav {
  display: flex;
  gap: 35px;
}

.navbar nav a {
  color: #4c5c53;
  font-size: 14px;
}

.navbar nav a:hover {
  color: #39986a;
}

.nav-button {
  background: #205b42;
  color: white;
  padding: 12px 22px;
  border-radius: 6px;
  font-size: 13px;
}

/* HERO SECTION */

.hero {
  min-height: 440px;
  padding: 70px 10%;
  background: linear-gradient(120deg, #e5f3e9, #f4f8ef);
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 30px;
}

.hero-content {
  max-width: 650px;
}

.tagline,
.section-tag {
  color: #37966a;
  letter-spacing: 2px;
  font-size: 12px;
  font-weight: bold;
  margin-bottom: 20px;
}

.hero h1 {
  font-size: 48px;
  line-height: 1.2;
  color: #173c30;
  margin-bottom: 20px;
}

.hero h1 span {
  color: #48a477;
}

.hero-description {
  color: #68776e;
  line-height: 1.8;
  max-width: 550px;
  margin-bottom: 28px;
  font-size: 15px;
}

.hero-button {
  display: inline-block;
  background: #205b42;
  color: white;
  padding: 15px 25px;
  border-radius: 6px;
  font-size: 14px;
}

.hero-button:hover,
.calculate-btn:hover {
  background: #17442f;
}

.hero-decoration {
  width: 220px;
  height: 220px;
  min-width: 220px;
  border-radius: 50%;
  background: #d0ead9;
  display: flex;
  align-items: center;
  justify-content: center;
}

.health-circle {
  width: 160px;
  height: 160px;
  border: 3px solid #65b789;
  border-radius: 50%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  color: #205b42;
  gap: 8px;
}

.health-circle strong {
  font-size: 32px;
}

.health-circle span {
  font-size: 10px;
  letter-spacing: 2px;
}

/* CALCULATOR */

.calculator-section {
  padding: 75px 10%;
}

.section-heading {
  text-align: center;
  margin-bottom: 35px;
}

.section-heading h2 {
  font-size: 34px;
  color: #173c30;
  margin-bottom: 12px;
}

.section-heading > p:last-child {
  color: #7a8980;
  font-size: 14px;
}

.calculator-card {
  max-width: 950px;
  margin: auto;
  display: grid;
  grid-template-columns: 1fr 1fr;
  background: white;
  border-radius: 15px;
  overflow: hidden;
  box-shadow: 0 8px 30px rgba(34, 76, 51, 0.08);
}

.input-section {
  padding: 40px;
}

.input-group {
  margin-bottom: 25px;
}

.input-group label {
  display: block;
  font-weight: bold;
  font-size: 14px;
  margin-bottom: 10px;
  color: #304c3e;
}

.input-wrapper {
  display: flex;
  align-items: center;
  border: 1px solid #dce7df;
  border-radius: 7px;
  padding-right: 15px;
  background: #fbfdfb;
}

.input-wrapper input {
  width: 100%;
  padding: 15px;
  border: none;
  outline: none;
  background: transparent;
  font-size: 14px;
}

.input-wrapper:focus-within {
  border-color: #48a477;
  box-shadow: 0 0 0 3px rgba(72, 164, 119, 0.12);
}

.input-wrapper span {
  color: #48a477;
  font-weight: bold;
  font-size: 13px;
}

.button-group {
  display: flex;
  gap: 12px;
  margin-top: 30px;
}

.calculate-btn {
  flex: 1;
  padding: 15px;
  background: #205b42;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-weight: bold;
}

.reset-btn {
  padding: 15px 20px;
  background: #edf4ef;
  color: #205b42;
  border: none;
  border-radius: 6px;
  cursor: pointer;
}

.reset-btn:hover {
  background: #dcebe1;
}

.error-message {
  color: #d33c3c;
  font-size: 13px;
  margin-top: 5px;
}

/* RESULT */

.result-section {
  background: #edf6ef;
  padding: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  min-height: 330px;
}

.empty-result {
  max-width: 290px;
}

.result-icon {
  width: 65px;
  height: 65px;
  margin: auto auto 20px;
  border-radius: 50%;
  background: #d6ecdc;
  color: #398b60;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 30px;
}

.empty-result h3 {
  color: #205b42;
  font-size: 19px;
  margin-bottom: 12px;
}

.empty-result p {
  color: #77887d;
  font-size: 13px;
  line-height: 1.7;
}

.result-content {
  width: 100%;
}

.result-label {
  color: #438e64;
  letter-spacing: 2px;
  font-size: 11px;
  font-weight: bold;
}

.bmi-number {
  font-size: 65px;
  color: #205b42;
  margin: 12px 0;
}

.status-badge {
  display: inline-block;
  padding: 9px 22px;
  border-radius: 30px;
  font-size: 14px;
  font-weight: bold;
  margin-bottom: 18px;
}

.underweight {
  background: #e4efff;
  color: #3268ae;
}

.normal {
  background: #d5f2df;
  color: #237345;
}

.overweight {
  background: #fff0d2;
  color: #a66b12;
}

.obese {
  background: #ffe0df;
  color: #bd3939;
}

.result-description {
  color: #61746a;
  font-size: 13px;
  margin-bottom: 20px;
}

.healthy-range {
  padding: 15px;
  background: white;
  border-radius: 8px;
}

.healthy-range h4 {
  color: #205b42;
  margin-bottom: 8px;
  font-size: 13px;
}

.healthy-range p {
  color: #39986a;
  font-size: 19px;
  font-weight: bold;
}

.healthy-range span {
  display: block;
  color: #87928a;
  font-size: 10px;
  margin-top: 7px;
}

/* BMI CATEGORIES */

.categories {
  max-width: 950px;
  margin: 55px auto 0;
}

.categories h3 {
  text-align: center;
  color: #173c30;
  font-size: 22px;
  margin-bottom: 25px;
}

.category-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 15px;
}

.category-card {
  text-align: center;
  padding: 23px 10px;
  border-radius: 9px;
}

.category-card span {
  font-size: 12px;
}

.category-card h4 {
  margin-top: 10px;
  font-size: 14px;
}

.category-card.under {
  background: #e4efff;
  color: #3268ae;
}

.category-card.normal {
  background: #d5f2df;
  color: #237345;
}

.category-card.over {
  background: #fff0d2;
  color: #a66b12;
}

.category-card.obese {
  background: #ffe0df;
  color: #bd3939;
}

/* ABOUT */

.about-section {
  text-align: center;
  padding: 70px 20px;
  background: #edf6ef;
}

.about-section h2 {
  color: #173c30;
  font-size: 30px;
  margin-bottom: 20px;
}

.about-section > p:not(.section-tag) {
  max-width: 650px;
  margin: 0 auto 15px;
  color: #68776e;
  line-height: 1.8;
  font-size: 14px;
}

.about-section .disclaimer {
  font-size: 12px;
}

/* FOOTER */

.footer {
  background: #173c30;
  color: white;
  text-align: center;
  padding: 40px 20px;
}

.footer h2 {
  font-size: 30px;
  margin-bottom: 10px;
}

.footer p {
  color: #c7d7cb;
  font-size: 13px;
  margin: 12px;
}

.footer hr {
  width: 80%;
  margin: 25px auto;
  border: 0;
  border-top: 1px solid #496455;
}

.footer h4 {
  margin: 15px 0;
}

.footer .copyright {
  font-size: 11px;
  margin-top: 20px;
}

/* RESPONSIVE DESIGN */

@media (max-width: 750px) {
  .navbar {
    padding: 0 5%;
  }

  .navbar nav {
    gap: 12px;
  }

  .navbar nav a {
    font-size: 11px;
  }

  .nav-button {
    display: none;
  }

  .hero {
    padding: 60px 7%;
  }

  .hero h1 {
    font-size: 35px;
  }

  .hero-decoration {
    display: none;
  }

  .calculator-section {
    padding: 55px 5%;
  }

  .calculator-card {
    grid-template-columns: 1fr;
  }

  .input-section,
  .result-section {
    padding: 30px 22px;
  }

  .category-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .section-heading h2 {
    font-size: 28px;
  }
}

@media (max-width: 400px) {
  .navbar nav {
    gap: 8px;
  }

  .navbar nav a {
    font-size: 10px;
  }

  .logo {
    font-size: 22px;
  }

  .hero h1 {
    font-size: 30px;
  }
}
```
index.css
```

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  min-width: 320px;
}

```
main.jsx
```

import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
```


## OUTPUT

![alt text](image-1.png)
![alt text](image.png)

## RESULT
The program for creating BMI Calculator using React Router is executed successfully.