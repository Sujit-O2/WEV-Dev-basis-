import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

function App() {
  const [semesters, setSemesters] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [rollNumber, setRollNumber] = useState('');
  const [studentInfo, setStudentInfo] = useState(null);

  // This is a placeholder URL - you'll need to replace it with the actual BPUT API endpoint
  const API_BASE_URL = 'https://bputexam.in/StudentSection/Result.aspx/GetResult';

  const fetchResults = async () => {
    if (!rollNumber.trim()) {
      setError('Please enter your roll number');
      return;
    }

    setLoading(true);
    setError('');
    
    try {
      // Note: BPUT might have CORS restrictions. You might need to use a proxy
      // or check their actual API endpoint structure
      const response = await axios.post(API_BASE_URL, {
        rollno: rollNumber,
        // Add other required parameters as per BPUT's API
      }, {
        headers: {
          'Content-Type': 'application/json',
        }
      });

      // Process the response data based on BPUT's actual response structure
      if (response.data && response.data.d) {
        const data = JSON.parse(response.data.d);
        setSemesters(data.semesters || []);
        setStudentInfo(data.studentInfo || null);
      } else {
        setError('No data found for this roll number');
      }
    } catch (err) {
      console.error('Error fetching results:', err);
      setError('Failed to fetch results. Please check your roll number and try again.');
    } finally {
      setLoading(false);
    }
  };

  // Alternative: If BPUT doesn't have a direct API, you might need to use web scraping
  // This would require a backend server due to CORS restrictions
  const fetchWithProxy = async () => {
    setLoading(true);
    try {
      // You would need to set up a backend proxy for this
      const response = await axios.get(`/api/bput-results?rollNumber=${rollNumber}`);
      setSemesters(response.data.semesters);
      setStudentInfo(response.data.studentInfo);
    } catch (err) {
      setError('Error fetching results');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    fetchResults();
  };

  return (
    <div className="App">
      <div className="container">
        <h1>BPUT Semester Results</h1>
        
        <form onSubmit={handleSubmit} className="search-form">
          <div className="input-group">
            <input
              type="text"
              value={rollNumber}
              onChange={(e) => setRollNumber(e.target.value)}
              placeholder="Enter your Roll Number"
              className="roll-input"
            />
            <button type="submit" disabled={loading} className="search-btn">
              {loading ? 'Fetching...' : 'Get Results'}
            </button>
          </div>
        </form>

        {error && <div className="error-message">{error}</div>}

        {studentInfo && (
          <div className="student-info">
            <h2>Student Information</h2>
            <p><strong>Name:</strong> {studentInfo.name}</p>
            <p><strong>Roll Number:</strong> {studentInfo.rollNumber}</p>
            <p><strong>Branch:</strong> {studentInfo.branch}</p>
          </div>
        )}

        {semesters.length > 0 && (
          <div className="results-container">
            <h2>Semester Results</h2>
            <div className="semesters-grid">
              {semesters.map((semester, index) => (
                <div key={index} className="semester-card">
                  <h3>Semester {semester.semesterNumber}</h3>
                  <p><strong>SGPA:</strong> {semester.sgpa}</p>
                  <p><strong>CGPA:</strong> {semester.cgpa}</p>
                  <p><strong>Status:</strong> {semester.status}</p>
                  
                  {semester.subjects && (
                    <div className="subjects-list">
                      <h4>Subjects:</h4>
                      {semester.subjects.map((subject, subIndex) => (
                        <div key={subIndex} className="subject-item">
                          <span>{subject.name}: </span>
                          <strong>{subject.grade}</strong>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Sample data for testing without API */}
        {!loading && semesters.length === 0 && !error && (
          <div className="sample-data">
            <p>Enter your roll number to fetch results, or use sample data for testing:</p>
            <button 
              onClick={() => {
                setSemesters([
                  {
                    semesterNumber: 1,
                    sgpa: '8.5',
                    cgpa: '8.5',
                    status: 'PASS',
                    subjects: [
                      { name: 'Mathematics', grade: 'A' },
                      { name: 'Physics', grade: 'B' },
                      { name: 'Chemistry', grade: 'A' }
                    ]
                  },
                  {
                    semesterNumber: 2,
                    sgpa: '8.8',
                    cgpa: '8.65',
                    status: 'PASS',
                    subjects: [
                      { name: 'Programming', grade: 'A' },
                      { name: 'Electrical', grade: 'B' },
                      { name: 'Mechanics', grade: 'A' }
                    ]
                  }
                ]);
                setStudentInfo({
                  name: 'John Doe',
                  rollNumber: '2001001001',
                  branch: 'Computer Science'
                });
              }}
              className="sample-btn"
            >
              Load Sample Data
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;