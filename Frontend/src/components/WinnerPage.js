import React, { useEffect, useState } from 'react';
import axios from 'axios';

function WinnerPage() {
  const [winner, setWinner] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    // Fetch the winner
    axios.get('http://localhost:5000/api/election/winner')
      .then(response => {
        setWinner(response.data);
      })
      .catch(error => {
        console.error('Error fetching winner:', error);
        setError('Error fetching winner');
      });
  }, []);

  return (
    <>
      <nav className="navbar navbar-expand-lg navbarEvent">
        <div className="container-fluid">
          <a className="navbar-brand" href="#">
            Skyline Heights
          </a>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarSupportedContent"
            aria-controls="navbarSupportedContent"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              <li className="nav-item">
                <a className="nav-link active" aria-current="page" href="/resident-home">
                  Home
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="/vote-page">
                  Vote
                </a>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      <div style={{ textAlign: 'center', marginTop: '50px' }}>
        <h2>Congratulations! Our New President is</h2>

        {error && <p style={{ color: 'red' }}>{error}</p>}

        {winner ? (
          <div style={{ marginTop: '30px' }}>
            <img
              src={`http://localhost:5000/${winner.profile_picture || 'uploads/default-profile-picture.jpg'}`}
              alt={winner.full_name}
              style={{
                width: '200px',
                height: '200px',
                borderRadius: '50%',
                border: '5px solid #4CAF50',
                objectFit: 'cover',
                marginBottom: '20px',
              }}
            />
            <h3 style={{ fontSize: '24px', color: '#333' }}>{winner.full_name}</h3>
            <p style={{ fontSize: '18px', color: '#666' }}>
              Apartment No: {winner.apartment_no}
            </p>
            <p style={{ fontSize: '18px', color: '#4CAF50' }}>
              Total Votes: {winner.total_votes}
            </p>
          </div>
        ) : (
          <p>No winner declared yet.</p>
        )}
      </div>
    </>
  );
}

export default WinnerPage;
