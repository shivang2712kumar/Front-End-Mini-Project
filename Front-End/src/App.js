import React, { useState } from 'react';
import axios from 'axios';
import './App.css';

function App() {
  const [formData, setFormData] = useState({
    hours: '',
    attendance: '',
    assignments: '',
    algorithm: 'Linear Regression'
  });
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setResult(null);

    try {
      const response = await axios.post('http://127.0.0.1:8000/predict', {
        hours: parseFloat(formData.hours),
        attendance: parseFloat(formData.attendance),
        assignments: parseFloat(formData.assignments),
        algorithm: formData.algorithm
      });
      setResult(response.data);
    } catch (err) {
      setError("Failed to connect to the backend. Is your FastAPI server running?");
      console.error(err);
    }
  };

  return (
    <div className="app-container">
      <div className="card glass-effect">
        <h1 className="gradient-text">EduPredict</h1>
        <p className="subtitle">AI-Powered Student Analytics</p>
        
        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label>Hours Studied</label>
            <input type="number" name="hours" placeholder="e.g. 5" onChange={handleChange} required />
          </div>

          <div className="input-group">
            <label>Attendance (%)</label>
            <input type="number" name="attendance" placeholder="e.g. 85" onChange={handleChange} required />
          </div>

          <div className="input-group">
            <label>Assignments Completed</label>
            <input type="number" name="assignments" placeholder="e.g. 4" onChange={handleChange} required />
          </div>

          <div className="input-group">
            <label>Machine Learning Model</label>
            <select name="algorithm" onChange={handleChange} className="custom-select">
              <option value="Linear Regression">Linear Regression</option>
              <option value="SVM">Support Vector Machine</option>
              <option value="Naïve Bayes">Naïve Bayes</option>
              <option value="ANN">Artificial Neural Network</option>
            </select>
          </div>

          <button type="submit" className="predict-btn hover-effect">Analyze Performance</button>
        </form>
        
        {error && <div className="error-message fade-in">{error}</div>}

        {result && !result.error && (
          <div className={`result-box fade-in ${result.status === 'Pass' ? 'pass' : 'fail'}`}>
            <h2>Prediction Generated</h2>
            <div className="result-details">
              <p><span>Model:</span> <strong>{result.algorithm_used}</strong></p>
              <p><span>Status:</span> <strong className="status-badge">{result.status}</strong></p>
              {result.score > 0 && <p><span>Estimated Score:</span> <strong>{result.score}%</strong></p>}
            </div>
          </div>
        )}

        {result && result.error && (
          <div className="error-message fade-in">{result.error}</div>
        )}
      </div>
    </div>
  );
}

export default App;