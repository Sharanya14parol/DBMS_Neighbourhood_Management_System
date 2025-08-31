import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../App.css';
const HomePage = () => {
  const navigate = useNavigate();  // Hook for navigation

  const handleLoginClick = () => {
    navigate('/login');  // Navigate to the login page
  };

  const handleResidentRegistrationClick = () => {
    navigate('/resident-registration');  // Navigate to the ResidentRegistration page
  };
  const handleCommunityGuidelinesClick = () => {
    navigate('/guidelines'); // Navigate to the guidelines page
  }
  const DisplayAmenitiesClick = () => {
    navigate('/display-amenities'); // Navigate to the guidelines page
  }
  return (
    <div className="App">
      <header className="App-header">
        <nav className="navbar">
          <div className="logo">Skyline Heights</div>
          <div className="nav-buttons">
            <button className="nav-button login" onClick={handleLoginClick}>Login</button>
            <button className="nav-button new_resident" onClick={handleResidentRegistrationClick}>New resident</button>
            {/* <button className="nav-button guidelines" onClick={handleCommunityGuidelinesClick}>
              Community Guidelines
            </button> */}
            {/* <button className="nav-button amenities" onClick={DisplayAmenitiesClick }>
              Amenities
            </button> */}
          </div>
        </nav>
      </header>

      <main className="content">
        <div className="welcome-section">
          <img
            className="hero-image"
            src="https://img.freepik.com/free-photo/modern-luxury-apartments-reflect-futuristic-urban-growth-generated-by-ai_188544-26162.jpg"
            alt="Skyline Heights"
          />
          <div className="text-content">
            <h2>Welcome to Skyline Heights</h2>
            <p>
              Welcome to Skyline Heights, where comfort meets convenience. Explore a range of beautiful apartments designed to elevate your living experience. Your dream home is just a few clicks away.
            </p>
          </div>
        </div>

        <div className="quote-section">
          <p className="quote"></p>
        </div>
      </main>
    </div>
  );
};

export default HomePage;
