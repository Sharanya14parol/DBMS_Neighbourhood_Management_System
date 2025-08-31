import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { jwtDecode } from 'jwt-decode';

function VotePage() {
  const [candidates, setCandidates] = useState([]);
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [hasVoted, setHasVoted] = useState(false);

  useEffect(() => {
    // Fetch candidates
    axios.get('http://localhost:5000/api/election/candidates')
      .then(response => {
        setCandidates(response.data);
      })
      .catch(error => {
        console.error('Error fetching candidates:', error);
        setError('Error fetching candidates');
      });

    // Check if the user has already voted (from localStorage)
    const storedHasVoted = localStorage.getItem('hasVoted') === 'true';
    setHasVoted(storedHasVoted); // Set state based on stored value
  }, []); // This effect runs only once when the component mounts

  // Handle vote submission
  const handleVote = async (candidate_id) => {
    const token = localStorage.getItem('token');
    if (!token) {
      setError('You must be logged in to vote');
      return;
    }

    if (hasVoted) {
      setError('You have already voted');
      return;
    }

    const decoded = jwtDecode(token);
    try {
      // Send vote with token in headers
      const response = await axios.post(
        'http://localhost:5000/api/election/vote',
        { candidate_id },
        { headers: { Authorization: `Bearer ${token}`} }
      );

      setSuccessMessage(response.data.message);
      setError('');  // Clear previous errors if vote is successful
      setHasVoted(true); // Set hasVoted to true after a successful vote

      // Store the vote status in localStorage to prevent future votes
      localStorage.setItem('hasVoted', 'true');
    } catch (error) {
      setError(error.response ? error.response.data.message : error.message);
      setSuccessMessage('');
    }
  };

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
                <a className="nav-link" href="#">
                  View Events
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="/announcement-display">
                  View Announcements
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="/staff-display">
                  Staff
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="/contact">
                  Contact
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="/guidelines">
                  View Community Guidelines
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#">
                  Amenities
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="/vote-page">
                  Vote
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="winner-page">
                  Result 
                </a>
              </li>
            </ul>
          </div>
        </div>
      </nav>

    <div>
      <h2>Vote for a Candidate</h2>

      {/* Display success message */}
      {successMessage && <p style={{ color: 'green' }}>{successMessage}</p>}

      {/* Display error message */}
      {error && <p style={{ color: 'red' }}>{error}</p>}

      <div>
        {candidates.map(candidate => (
          <div key={candidate.candidate_id} style={{ marginBottom: '20px', display: 'flex', alignItems: 'center' }}>
            {/* Candidate Image */}
            <img
  src={`http://localhost:5000/${candidate.profile_picture || 'uploads/default-profile-picture.jpg'}`}
  alt={candidate.full_name || 'Default Candidate'}
  style={{
    width: '150px', // Fixed width
    height: '150px', // Fixed height to make it a perfect circle
    borderRadius: '50%', // Makes it a circle
    border: '3px solid #4CAF50', // Green border for styling
    objectFit: 'cover', // Ensures the image is properly cropped to fit
    objectPosition: 'center', // Centers the image within the circle
    boxShadow: '0 4px 8px rgba(0, 0, 0, 0.2)', // Optional shadow
  }}
/>

            
            {/* Candidate Name */}
            <h3 style={{ marginLeft: '20px', fontSize: '18px', fontWeight: 'bold', color: '#333' }}>
              {candidate.full_name}
            </h3>
            {/* Vote Button */}
            <button
              onClick={() => handleVote(candidate.candidate_id)}
              disabled={hasVoted}
              style={{
                marginLeft: '20px',
                padding: '8px 16px',
                fontSize: '16px',
                backgroundColor: '#4CAF50',
                color: 'white',
                border: 'none',
                borderRadius: '5px',
                cursor: 'pointer',
                opacity: hasVoted ? 0.6 : 1,
                transition: 'background-color 0.3s ease',
              }}
            >
              Vote
            </button>
          </div>
        ))}
      </div>
    </div>
    </>
  );
}

export default VotePage;